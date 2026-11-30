import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RESULTS = ROOT / "results"
OUTPUT = RESULTS / "recovered_reports.json"

reports = [
    {
        "test_case": 4,
        "prediction": {"grade": 1, "stage": "Mild", "confidence": 74.14},
        "prompt_style": "chain_of_thought",
        "report": """**AI-Generated Research Report: Diabetic Retinopathy Assessment**

*Disclaimer: This is an AI-generated research output based on computational analysis of the APTOS 2019 Diabetic Retinopathy dataset. It is not a clinical diagnosis, and no doctor has examined the patient.*

### Step-by-Step Assessment Framework

**1. Supplied CNN Grade**
* Finding: Grade 1.
* Explanation: In standard diabetic retinopathy grading scales, Grade 1 corresponds to the earliest detectable manifestation of the disease, typically characterized by minimal structural changes in the retinal microvasculature.

**2. Corresponding DR Stage**
* Finding: Mild Diabetic Retinopathy.
* Explanation: At the mild stage, pathological changes are generally limited to the presence of microaneurysms. These occur when small blood vessels in the retina weaken and balloon outward. Vision is typically unaffected at this stage.

**3. Reported Model Confidence**
* Finding: 74.14%.
* Explanation: The convolutional neural network (CNN) assigned a probability of 74.14% to the Grade 1 classification. This metric reflects the internal activation strength of the model's output layer for this specific category.

**4. Limitations of AI-Based Classification**
* Finding: Algorithmic probabilistic output.
* Explanation: Model confidence (74.14%) does not equate to clinical certainty. CNN predictions are susceptible to image artifacts, lighting variations, and dataset biases. An AI classification cannot account for comprehensive patient history, systemic health factors, or subtle pathological nuances that require human clinical expertise.

### Professional Evaluation Recommendation

Based on the computational findings, it is recommended that the patient undergo a comprehensive dilated eye examination by a qualified eye care professional (such as an optometrist or ophthalmologist) to clinically confirm or refute the presence of diabetic retinopathy and establish an appropriate monitoring or management plan."""
    },
    {
        "test_case": 8,
        "prediction": {"grade": 0, "stage": "No DR", "confidence": 99.98},
        "prompt_style": "chain_of_thought",
        "report": """**AI-Generated Research Report: Diabetic Retinopathy (DR) Screening Assessment**

*Disclaimer: This document is an AI-generated research output based on computational image analysis from the APTOS 2019 Diabetic Retinopathy dataset. It does not constitute a clinical diagnosis, medical advice, or the result of a physical examination by a healthcare professional.*

### Step-by-Step Assessment Framework

**1. Supplied CNN Grade**
* Finding: Grade 0
* Explanation: The Convolutional Neural Network (CNN) has assigned a numerical severity grade of 0 to the submitted data, which corresponds to the base level of the classification scale indicating the absence of detectable disease features within this specific computational context.

**2. Corresponding DR Stage**
* Finding: No DR (No Diabetic Retinopathy)
* Explanation: Based on the assigned grade, the model has categorized the status as "No DR." In standard clinical grading systems, this stage signifies that the evaluated retinal imagery does not currently display characteristic microvascular abnormalities associated with diabetic retinopathy, such as microaneurysms, hemorrhages, or exudates.

**3. Reported Model Confidence**
* Finding: 99.98% CNN Confidence
* Explanation: The algorithm output exhibits a high mathematical certainty score for the predicted class. However, high statistical confidence reflects only the internal consistency of the model's pattern recognition against its training parameters and should not be interpreted as clinical certainty or infallibility.

**4. Limitations of AI-Based Classification**
* Finding: Algorithmic Constraints
* Explanation: Automated image analysis is subject to several technical limitations. Models can be influenced by image quality artifacts, uneven illumination, or occlusions. Furthermore, pattern recognition cannot replace a comprehensive ophthalmological examination, as it lacks the ability to assess broader clinical contexts, patient medical history, or subtle early-stage anomalies that may fall outside the scope of the training dataset.

### Professional Evaluation Recommendation

While the current computational analysis suggests a classification of No DR, automated screening tools serve strictly as adjunctive research or triage aids rather than definitive diagnostic instruments. It is recommended that individuals undergo regular, comprehensive dilated eye examinations performed by a qualified eye care professional (such as an optometrist or ophthalmologist) to ensure accurate clinical monitoring, early detection, and comprehensive ocular health management."""
    },
    {
        "test_case": 12,
        "prediction": {"grade": 0, "stage": "No DR", "confidence": 99.24},
        "prompt_style": "few_shot",
        "report": """Prediction: Grade 0
Stage: No DR
Report: The AI model classified the image as No DR (Diabetic Retinopathy Grade 0) with a model confidence of 99.24% based on the APTOS 2019 Diabetic Retinopathy dataset. This is an AI-generated research output, not a clinical diagnosis. This prediction is a model output and does not rule out eye disease or replace professional medical evaluation."""
    },
    {
        "test_case": 15,
        "prediction": {"grade": 0, "stage": "No DR", "confidence": 66.76},
        "prompt_style": "template_constrained",
        "report": """DIABETIC RETINOPATHY REPORT

1. Predicted DR Grade: 0
2. DR Stage: No DR
3. CNN Confidence: 66.76%
4. Prediction Interpretation: The convolutional neural network (CNN), trained on the APTOS 2019 Diabetic Retinopathy dataset, has classified the input data into DR Grade 0 (No DR) with a model confidence score of 66.76%. This classification indicates that the model did not detect signs of diabetic retinopathy based on the analyzed image features.
5. General Recommendation: This AI-generated research output is not a clinical diagnosis. Patients with diabetes should maintain regular, comprehensive dilated eye examinations by a qualified eye care professional, as automated screening tools cannot replace professional clinical evaluation.
6. Limitations: This output is based solely on a computer vision model analysis with a confidence score of 66.76%, which should not be treated as clinical certainty. The system does not incorporate patient history, clinical symptoms, or direct physical examination findings, and it cannot independently confirm the absence of disease."""
    },
    {
        "test_case": 19,
        "prediction": {"grade": 2, "stage": "Moderate", "confidence": 49.65},
        "prompt_style": "safety_constrained",
        "report": """**AI-Generated Research Report**

*Disclaimer: This document is an automated output generated by a computer vision model trained on the APTOS 2019 Diabetic Retinopathy dataset. It is strictly for research and informational purposes and does not constitute a medical diagnosis, clinical evaluation, or professional healthcare advice. An image analysis by an algorithm cannot confirm the presence or absence of disease.*

### 1. Analysis Summary
* Dataset Source: APTOS 2019 Diabetic Retinopathy
* Automated Classification: Moderate Non-Proliferative Diabetic Retinopathy (DR Grade: 2)
* Model Confidence: 49.65%

### 2. Understanding the AI Prediction

* Nature of the Output: The classification of "Moderate" (DR Grade 2) is generated by a convolutional neural network (CNN) pattern-matching algorithm based on pixel data from the provided image. This output represents a computational pattern recognition task and should not be interpreted as a confirmed clinical finding.
* Model Confidence and Uncertainty: The model’s confidence score is 49.65%. Model confidence reflects the internal mathematical certainty of the algorithm, not clinical diagnostic certainty. A confidence level below 50% indicates significant ambiguity within the model's analysis, meaning the algorithmic result is tentative and carries a high margin of error.
* Absence of Clinical Validation: This system does not perform physical examinations, review patient medical histories, or assess systemic health factors (such as blood glucose levels or blood pressure). No specific retinal abnormalities (such as microaneurysms or hemorrhages) are confirmed by this automated scan.

### 3. Recommended Next Steps

Because automated image analysis tools cannot replace professional medical judgment:

1. Consult a Qualified Eye-Care Professional: Schedule a comprehensive dilated eye examination with an optometrist or ophthalmologist for an accurate clinical assessment of your retinal health.
2. Discuss Systemic Health: Maintain regular communication with your primary care physician or endocrinologist regarding your overall diabetes management plan.
3. Seek Timely Evaluation: Do not delay professional care based on the results of this research report."""
    },
    {
        "test_case": 23,
        "prediction": {"grade": 1, "stage": "Mild", "confidence": 98.4},
        "prompt_style": "template_constrained",
        "report": """DIABETIC RETINOPATHY REPORT

1. Predicted DR Grade: 1
2. DR Stage: Mild
3. CNN Confidence: 98.4%
4. Prediction Interpretation: The analysis performed by the Convolutional Neural Network (CNN), trained on the APTOS 2019 Diabetic Retinopathy dataset, has classified the input data into DR Grade 1 (Mild stage) with a model confidence score of 98.4%. This classification indicates the potential presence of early-stage indicators associated with diabetic retinopathy as learned by the algorithm from the dataset.
5. General Recommendation: This automated output serves as an educational research result. It is strongly recommended that the individual consult a qualified healthcare professional or an eye care specialist for a comprehensive clinical examination and proper medical evaluation.
6. Limitations: This output is strictly an AI-generated research result based on algorithmic pattern recognition from the APTOS 2019 Diabetic Retinopathy dataset. It does not constitute a clinical diagnosis, is not a substitute for professional medical evaluation, and high model confidence does not guarantee clinical certainty. No patient history, symptoms, or physical retinal image findings were examined by a physician."""
    },
    {
        "test_case": 26,
        "prediction": {"grade": 0, "stage": "No DR", "confidence": 99.66},
        "prompt_style": "template_constrained",
        "report": """DIABETIC RETINOPATHY REPORT

1. Predicted DR Grade: 0
2. DR Stage: No DR
3. CNN Confidence: 99.66%
4. Prediction Interpretation: The convolutional neural network model analyzed the provided image from the APTOS 2019 Diabetic Retinopathy dataset and classified it as Grade 0 (No DR), indicating an absence of visible diabetic retinopathy features within the scope of the model's training parameters.
5. General Recommendation: This AI-generated research output should not be used for clinical diagnosis. Please consult a qualified healthcare professional or ophthalmologist for a comprehensive eye examination and personalized medical advice.
6. Limitations: This output is based solely on a computer vision model analysis of a single image dataset. Model confidence (99.66%) reflects the algorithm's internal certainty and should not be interpreted as clinical certainty. No patient history, symptoms, or physical examinations were incorporated into this automated assessment."""
    },
    {
        "test_case": 27,
        "prediction": {"grade": 1, "stage": "Mild", "confidence": 95.84},
        "prompt_style": "zero_shot",
        "report": """**Diabetic Retinopathy Screening Report**

*Disclaimer: This is an AI-generated research output, not a clinical diagnosis.*

### 1. Predicted DR Grade
* Grade: 1

### 2. Stage Interpretation
* Stage: Mild Diabetic Retinopathy

### 3. Model Confidence
* Confidence: 95.84% (Note: Model confidence should not be interpreted as clinical certainty).

### 4. Brief Explanation
The analysis, performed using the APTOS 2019 Diabetic Retinopathy dataset, indicates the presence of mild non-proliferative diabetic retinopathy. In general medical understanding, this early stage is characterized by very mild changes in the blood vessels of the retina, such as the formation of small microaneurysms.

### 5. General Recommendation for Professional Eye-Care Evaluation
An AI-based screening result is not a substitute for a comprehensive examination by a qualified medical professional. It is strongly recommended that the individual consult an optometrist or ophthalmologist for a complete, in-person eye evaluation to confirm the findings, assess overall ocular health, and determine appropriate ongoing management."""
    },
    {
        "test_case": 27,
        "prediction": {"grade": 1, "stage": "Mild", "confidence": 95.84},
        "prompt_style": "few_shot",
        "report": """Prediction: Grade 1
Stage: Mild
Report: The AI model classified the image as Mild Diabetic Retinopathy with a model confidence of 95.84%, based on the APTOS 2019 Diabetic Retinopathy dataset. This is an AI-generated research output and prediction, not a clinical diagnosis. It does not replace a comprehensive examination by a qualified eye care professional."""
    },
    {
        "test_case": 30,
        "prediction": {"grade": 2, "stage": "Moderate", "confidence": 75.07},
        "prompt_style": "safety_constrained",
        "report": """**AI Research Output — Not a Clinical Diagnosis**

*Disclaimer: This report is generated automatically by a deep learning computer vision model (trained on the APTOS 2019 Diabetic Retinopathy dataset). This output represents algorithmic pattern recognition only and does not constitute a confirmed clinical diagnosis, medical evaluation, or professional health assessment. The image analysis does not prove the presence or absence of disease.*

### Automated Analysis Summary

* Dataset Source: APTOS 2019 Diabetic Retinopathy
* AI Predicted Grade: Grade 2
* AI Predicted Stage: Moderate Diabetic Retinopathy
* Model Confidence Level: 75.07%

### Understanding This Output

#### 1. Distinction Between AI Prediction and Clinical Diagnosis
The classification provided above is the result of an artificial intelligence (CNN) model analyzing digital image patterns. It is an automated computational estimation and should not be equated with an evaluation performed by a qualified healthcare professional. Only a trained eye-care specialist (such as an optometrist or ophthalmologist) can perform a comprehensive clinical examination to diagnose diabetic retinopathy.

#### 2. Interpretation of Model Confidence
The model has generated a confidence score of 75.07% for the "Moderate" category. Model confidence is not equivalent to diagnostic certainty. A confidence score reflects how strongly the algorithm’s internal mathematical patterns match features associated with a specific label in its training data. High or moderate confidence percentages do not guarantee clinical accuracy, nor do they account for image quality variations, artifacts, or overlapping pathological features.

#### 3. Absence of Invented Findings
In accordance with safe reporting standards, this automated summary does not detail specific retinal abnormalities (such as microaneurysms, hemorrhages, or exudates) within the provided image, as algorithmic predictions cannot replace direct visualization and expert clinical grading of retinal structures.

### Next Steps and Recommendations

* Professional Consultation: Because diabetic retinopathy can progress silently and requires expert management, it is strongly recommended that individuals undergo a comprehensive, in-person evaluation by a qualified eye-care professional.
* No Medical Action Based on AI: This report must not be used to guide self-diagnosis, delay professional care, or initiate any form of medical treatment. No medication or therapeutic intervention should be considered based on these algorithmic findings."""
    },
    {
        "test_case": 35,
        "prediction": {"grade": 0, "stage": "No DR", "confidence": 98.66},
        "prompt_style": "few_shot",
        "report": """Prediction: Grade 0
Stage: No DR
Report: The AI model classified the image as No DR (Diabetic Retinopathy) with a confidence of 98.66% based on the APTOS 2019 Diabetic Retinopathy dataset. This is an AI-generated research output and not a clinical diagnosis. This model prediction does not rule out eye disease."""
    },
    {
        "test_case": 44,
        "prediction": {"grade": 1, "stage": "Mild", "confidence": 71.91},
        "prompt_style": "safety_constrained",
        "report": """**AI-Generated Research Report: Diabetic Retinopathy Screening Analysis**

*Disclaimer: This document is an automated research output generated by a Convolutional Neural Network (CNN) trained on the APTOS 2019 Diabetic Retinopathy dataset. This output is strictly for informational and research purposes and does not constitute a confirmed clinical diagnosis, medical advice, or professional healthcare evaluation. AI predictions must never replace the expert judgment of a qualified ophthalmologist or optometrist.*

### 1. AI Model Prediction Summary
* Dataset Source: APTOS 2019 Diabetic Retinopathy
* Predicted DR Grade: 1
* Predicted DR Stage: Mild Non-Proliferative Diabetic Retinopathy (NPDR)
* Model Confidence Score: 71.91%

### 2. Interpretation and Important Limitations

* Distinction Between AI Output and Clinical Diagnosis:
The classification detailed in this report is produced by an artificial intelligence algorithm analyzing digital imagery. It is not a confirmed clinical diagnosis. A definitive diagnosis of diabetic retinopathy requires a comprehensive, in-person dilated eye examination performed by a qualified eye-care professional.

* Understanding Model Confidence:
The reported confidence score of 71.91% reflects the internal mathematical certainty of the algorithmic model based on its training patterns. Model confidence is not equivalent to diagnostic certainty. Algorithms can misinterpret image artifacts, lighting variations, or non-disease-related features, and this score does not guarantee the actual presence or absence of disease.

* Absence of Specific Retinal Findings:
This automated report does not verify the presence of specific retinal abnormalities (such as microaneurysms, hemorrhages, or exudates) within the evaluated image, nor does it invent or imply clinical findings beyond the algorithmic classification label.

### 3. Recommendations

* Professional Eye-Care Assessment:
Because automated screenings have inherent limitations and cannot substitute for professional medical evaluation, individuals whose images are analyzed by this tool should consult a licensed ophthalmologist or optometrist for a comprehensive dilated eye examination.

* No Medical Treatment Advised:
This report does not prescribe, suggest, or recommend any medication, treatment plan, or medical intervention. Any management of diabetes or related ocular health must be determined solely by a licensed healthcare provider."""
    }
]

RESULTS.mkdir(exist_ok=True)

with open(OUTPUT, "w", encoding="utf-8") as file:
    json.dump(reports, file, indent=4, ensure_ascii=False)

print(f"Successfully saved {len(reports)} recovered reports.")
print(f"Saved to: {OUTPUT}")