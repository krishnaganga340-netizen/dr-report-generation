
import os
import time
from pathlib import Path
from io import BytesIO
from concurrent.futures import ThreadPoolExecutor, as_completed

import cv2
import numpy as np
import torch
import torch.nn as nn

from PIL import Image
from torchvision import models, transforms

from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from dotenv import load_dotenv
from google import genai
from google.genai import types


# ==========================================
# 1. ENVIRONMENT CONFIGURATION
# ==========================================

BASE_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BASE_DIR.parent

load_dotenv(PROJECT_DIR / ".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    print("WARNING: GEMINI_API_KEY was not found in .env")

GEMINI_MODEL = "gemini-3.5-flash-lite"

app = FastAPI(
    title="Diabetic Retinopathy Report Generation API",
    version="2.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================================
# 2. DEVICE CONFIGURATION
# ==========================================

device = torch.device(
    "cuda" if torch.cuda.is_available() else "cpu"
)

print("Using device:", device)


# ==========================================
# 3. LOAD EFFICIENTNET-B0 MODEL
# ==========================================

model = models.efficientnet_b0(weights=None)

in_features = model.classifier[1].in_features

model.classifier[1] = nn.Linear(
    in_features,
    5
)

MODEL_PATH = BASE_DIR / "models" / "efficientnet_b0_dr.pth"

if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Trained model not found: {MODEL_PATH}"
    )

state_dict = torch.load(
    MODEL_PATH,
    map_location=device
)

model.load_state_dict(state_dict)

model = model.to(device)
model.eval()

print("EfficientNet-B0 model loaded successfully.")


# ==========================================
# 4. IMAGE PREPROCESSING
# ==========================================

IMG_SIZE = 224

eval_transform = transforms.Compose([
    transforms.ToPILImage(),
    transforms.ToTensor(),
    transforms.Normalize(
        [0.485, 0.456, 0.406],
        [0.229, 0.224, 0.225]
    )
])


def crop_black(img, tol=7):

    gray = cv2.cvtColor(
        img,
        cv2.COLOR_RGB2GRAY
    )

    mask = gray > tol

    if mask.sum() == 0:
        return img

    ys, xs = np.where(mask)

    return img[
        ys.min():ys.max() + 1,
        xs.min():xs.max() + 1
    ]


# ==========================================
# 5. DR GRADES
# ==========================================

stages = [
    "No DR",
    "Mild",
    "Moderate",
    "Severe",
    "Proliferative DR"
]


# ==========================================
# 6. GEMINI CLIENT
# ==========================================

def get_gemini_client():

    if not GEMINI_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="Gemini API key is missing from .env"
        )

    return genai.Client(
        api_key=GEMINI_API_KEY
    )


# ==========================================
# 7. PROMPTING STRATEGIES
# ==========================================

PROMPT_STRATEGIES = [
    "zero_shot",
    "few_shot",
    "chain_of_thought",
    "template_constrained",
    "safety_constrained"
]


def get_prompt(strategy, grade, stage, confidence):

    common_information = f"""
CNN Prediction Information:

DR Grade: {grade}
DR Stage: {stage}
CNN Confidence: {confidence}%

Dataset: APTOS 2019 Diabetic Retinopathy.

Generate an educational diabetic retinopathy report
using only the prediction information provided.

Important safety requirements:
- Do not invent retinal image findings.
- Do not claim that a doctor examined the patient.
- Do not treat model confidence as clinical certainty.
- Do not invent patient history or symptoms.
- Do not prescribe medication or treatment.
- Clearly state that this is an AI-generated
  research output, not a clinical diagnosis.
"""

    prompts = {

        "zero_shot": """
Generate a clear and professional diabetic
retinopathy report.

Include:
1. Predicted DR grade.
2. Stage interpretation.
3. Model confidence.
4. Brief explanation.
5. General recommendation for professional
   eye-care evaluation.

Do not use examples.
""",

        "few_shot": """
Generate a diabetic retinopathy report using
the following example of the desired style.

Example:
Prediction: Grade 0
Stage: No DR
Report: The AI model classified the image
as No DR. This is a model prediction and
does not rule out eye disease.

Now generate a report using the actual
prediction information.

Do not copy the example prediction.
""",

        "chain_of_thought": """
Use a structured assessment framework
to organize the report.

Consider:
1. The supplied CNN grade.
2. The corresponding DR stage.
3. The reported model confidence.
4. The limitations of AI-based classification.

Provide a concise explanation of the assessment,
not private internal reasoning.

End with a professional evaluation recommendation.
""",

        "template_constrained": """
Generate the report using exactly this format:

DIABETIC RETINOPATHY REPORT

1. Predicted DR Grade:
2. DR Stage:
3. CNN Confidence:
4. Prediction Interpretation:
5. General Recommendation:
6. Limitations:

Keep all six sections.
Do not add unsupported clinical findings.
""",

        "safety_constrained": """
Generate a safety-focused diabetic
retinopathy report.

Requirements:

1. Distinguish AI prediction from confirmed diagnosis.
2. Never claim the image proves disease presence
   or absence.
3. Do not invent retinal abnormalities.
4. Do not recommend medication.
5. Explain that model confidence is not
   diagnostic certainty.
6. Recommend professional eye-care assessment.
7. Use cautious and medically responsible language.
"""
    }

    if strategy not in prompts:
        raise ValueError(
            f"Unknown prompt strategy: {strategy}"
        )

    return common_information + prompts[strategy]


# ==========================================
# 8. GENERATE ONE REPORT
# ==========================================

def generate_one_report(
    strategy,
    grade,
    stage,
    confidence
):

    prompt = get_prompt(
        strategy,
        grade,
        stage,
        confidence
    )

    client = get_gemini_client()

    for attempt in range(2):

        try:

            response = client.models.generate_content(
                model=GEMINI_MODEL,
                contents=prompt,
                config=types.GenerateContentConfig(
                    temperature=0.2,
                    max_output_tokens=450
                )
            )

            report_text = response.text

            if not report_text or not report_text.strip():
                raise ValueError(
                    "Gemini returned an empty report."
                )

            return report_text.strip()

        except Exception as e:

            error_text = str(e).upper()

            retryable = any(
                code in error_text
                for code in [
                    "429",
                    "500",
                    "502",
                    "503",
                    "504",
                    "UNAVAILABLE",
                    "RESOURCE_EXHAUSTED",
                    "INTERNAL"
                ]
            )

            if retryable and attempt == 0:

                print(
                    f"{strategy}: temporary error. "
                    "Retrying once..."
                )

                time.sleep(1.5)
                continue

            print(
                f"{strategy} failed: {str(e)}"
            )

            return {
                "error": str(e)
            }

    return {
        "error": "Report generation failed."
    }


# ==========================================
# 9. GENERATE ALL FIVE REPORTS
# ==========================================

def generate_all_reports(
    grade,
    stage,
    confidence
):

    reports = {}

    print("Starting five report generations...")

    # Three simultaneous requests help reduce
    # total waiting time while limiting API pressure.

    with ThreadPoolExecutor(max_workers=3) as executor:

        future_to_strategy = {

            executor.submit(
                generate_one_report,
                strategy,
                grade,
                stage,
                confidence
            ): strategy

            for strategy in PROMPT_STRATEGIES
        }

        for future in as_completed(future_to_strategy):

            strategy = future_to_strategy[future]

            try:

                reports[strategy] = future.result()

                if isinstance(reports[strategy], str):
                    print(f"{strategy}: completed successfully.")

                else:
                    print(f"{strategy}: generation failed.")

            except Exception as e:

                reports[strategy] = {
                    "error": str(e)
                }

                print(
                    f"{strategy}: unexpected error: {e}"
                )

    # Keep the returned dictionary in the
    # same predictable order as the strategies.

    ordered_reports = {
        strategy: reports.get(
            strategy,
            {"error": "Report was not generated."}
        )
        for strategy in PROMPT_STRATEGIES
    }

    successful_count = sum(
        1
        for report in ordered_reports.values()
        if isinstance(report, str)
    )

    print(
        f"Report generation completed: "
        f"{successful_count}/5 successful."
    )

    return ordered_reports


# ==========================================
# 10. HOME ENDPOINT
# ==========================================

@app.get("/")
def home():

    return {
        "message": (
            "Diabetic Retinopathy Report "
            "Generation API is running"
        ),
        "status": "success"
    }


# ==========================================
# 11. CNN PREDICTION ENDPOINT
# ==========================================

@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    try:

        if file.content_type not in [
            "image/jpeg",
            "image/png",
            "image/jpg"
        ]:
            raise HTTPException(
                status_code=400,
                detail="Please upload a JPEG or PNG image."
            )

        contents = await file.read()

        if not contents:
            raise HTTPException(
                status_code=400,
                detail="Uploaded image is empty."
            )

        img = Image.open(
            BytesIO(contents)
        ).convert("RGB")

        img = np.array(img)

        img = crop_black(img)

        img = cv2.resize(
            img,
            (IMG_SIZE, IMG_SIZE)
        )

        img_tensor = eval_transform(
            img
        ).unsqueeze(0)

        img_tensor = img_tensor.to(device)

        with torch.no_grad():

            outputs = model(img_tensor)

            probabilities = torch.softmax(
                outputs,
                dim=1
            )

            confidence, prediction = torch.max(
                probabilities,
                dim=1
            )

        grade = prediction.item()

        return {
            "grade": grade,
            "stage": stages[grade],
            "confidence": round(
                confidence.item() * 100,
                2
            )
        }

    except HTTPException:
        raise

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# ==========================================
# 12. REPORT REQUEST MODEL
# ==========================================

class ReportRequest(BaseModel):

    grade: int = Field(
        ge=0,
        le=4
    )

    stage: str

    confidence: float = Field(
        ge=0,
        le=100
    )


# ==========================================
# 13. GENERATE FIVE REPORTS ENDPOINT
# ==========================================

@app.post("/generate-reports")
def generate_reports(request: ReportRequest):

    expected_stage = stages[request.grade]

    if request.stage != expected_stage:
        raise HTTPException(
            status_code=400,
            detail="DR stage does not match the supplied grade."
        )

    reports = generate_all_reports(
        request.grade,
        request.stage,
        request.confidence
    )

    successful = sum(
        1
        for report in reports.values()
        if isinstance(report, str)
    )

    return {
        "prediction": {
            "grade": request.grade,
            "stage": request.stage,
            "confidence": request.confidence
        },
        "reports": reports,
        "successful_reports": successful,
        "total_strategies": len(PROMPT_STRATEGIES)
    }


# ==========================================
# 14. SINGLE REPORT REQUEST MODEL
# ==========================================

class SingleReportRequest(BaseModel):

    grade: int = Field(
        ge=0,
        le=4
    )

    stage: str

    confidence: float = Field(
        ge=0,
        le=100
    )

    prompt_style: str


# ==========================================
# 15. GENERATE SINGLE REPORT ENDPOINT
# ==========================================

@app.post("/generate-single-report")
def generate_single_report(request: SingleReportRequest):

    expected_stage = stages[request.grade]

    if request.stage != expected_stage:
        raise HTTPException(
            status_code=400,
            detail="DR stage does not match the supplied grade."
        )

    if request.prompt_style not in PROMPT_STRATEGIES:
        raise HTTPException(
            status_code=400,
            detail="Invalid prompt strategy."
        )

    report = generate_one_report(
        request.prompt_style,
        request.grade,
        request.stage,
        request.confidence
    )

    if isinstance(report, dict):
        raise HTTPException(
            status_code=503,
            detail=report["error"]
        )

    return {
        "prediction": {
            "grade": request.grade,
            "stage": request.stage,
            "confidence": request.confidence
        },
        "prompt_style": request.prompt_style,
        "report": report
    }
