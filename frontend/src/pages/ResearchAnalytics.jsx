import { useState } from "react";
import {
  Activity,
  BrainCircuit,
  Eye,
  Microscope,
  Network,
  ShieldAlert,
  BookOpen,
  ChevronRight,
  Info,
  ScanEye,
  Layers3,
} from "lucide-react";

const stages = [
  {
    grade: 0,
    name: "No DR",
    type: "No apparent retinopathy",
    description:
      "No characteristic diabetic retinopathy lesions are identified in the retinal photograph.",
    signs: ["No visible DR lesions", "Retinal vessels remain the main visible structures"],
    clinical: "Continue routine diabetic eye screening according to clinical guidance.",
  },
  {
    grade: 1,
    name: "Mild NPDR",
    type: "Mild non-proliferative DR",
    description:
      "The defining feature is the presence of microaneurysms, which are small dilations of retinal capillaries.",
    signs: ["Microaneurysms", "Small red dots may be visible"],
    clinical: "Requires appropriate follow-up and professional assessment.",
  },
  {
    grade: 2,
    name: "Moderate NPDR",
    type: "Moderate non-proliferative DR",
    description:
      "Retinal abnormalities are more extensive than in mild NPDR, but do not meet the criteria for severe NPDR.",
    signs: ["More microaneurysms", "Retinal haemorrhages", "Hard exudates may occur"],
    clinical: "Requires clinical review and follow-up based on the overall eye examination.",
  },
  {
    grade: 3,
    name: "Severe NPDR",
    type: "Severe non-proliferative DR",
    description:
      "A more advanced stage involving extensive retinal vascular abnormalities. The 4-2-1 rule is used in clinical grading.",
    signs: [
      "Extensive intraretinal haemorrhages",
      "Venous beading",
      "Intraretinal microvascular abnormalities",
    ],
    clinical: "Needs timely specialist assessment because the risk of progression is higher.",
  },
  {
    grade: 4,
    name: "Proliferative DR",
    type: "Proliferative diabetic retinopathy",
    description:
      "Abnormal new blood vessels develop on the retina or optic disc. These vessels are fragile and may bleed.",
    signs: [
      "Neovascularisation",
      "Preretinal haemorrhage",
      "Vitreous haemorrhage may occur",
    ],
    clinical: "Requires prompt ophthalmologist assessment and management.",
  },
];

const lesions = [
  {
    name: "Microaneurysms",
    category: "Red lesion",
    appearance: "Tiny, round red dots",
    explanation:
      "Small outpouchings of retinal capillaries. They are commonly an early visible sign of diabetic retinopathy.",
    grade: "Often associated with mild NPDR",
    symbol: "●",
    color: "text-red-400",
  },
  {
    name: "Retinal haemorrhages",
    category: "Red lesion",
    appearance: "Flame-shaped or dot/blot red areas",
    explanation:
      "Blood leaking from damaged retinal vessels. Their appearance and distribution help clinicians assess severity.",
    grade: "Can occur in moderate or severe NPDR",
    symbol: "✦",
    color: "text-rose-400",
  },
  {
    name: "Hard exudates",
    category: "Yellow lesion",
    appearance: "Yellow-white deposits",
    explanation:
      "Lipid and protein deposits left after leakage from retinal blood vessels. Their location near the macula is clinically important.",
    grade: "May occur in different DR stages",
    symbol: "✧",
    color: "text-amber-300",
  },
  {
    name: "Cotton-wool spots",
    category: "White lesion",
    appearance: "Soft, fluffy white patches",
    explanation:
      "Areas of retinal nerve-fibre-layer injury associated with localised retinal ischaemia.",
    grade: "Can be seen in more advanced NPDR",
    symbol: "✺",
    color: "text-slate-200",
  },
  {
    name: "Venous beading",
    category: "Vascular change",
    appearance: "Irregular calibre along retinal veins",
    explanation:
      "Alternating areas of dilation and narrowing in retinal veins. It is an important marker in severe NPDR grading.",
    grade: "Severe NPDR feature",
    symbol: "〰",
    color: "text-violet-300",
  },
  {
    name: "Neovascularisation",
    category: "New vessel growth",
    appearance: "Abnormal new blood vessels",
    explanation:
      "Fragile new vessels grow on the retinal surface or optic disc in proliferative diabetic retinopathy.",
    grade: "Proliferative DR feature",
    symbol: "⑂",
    color: "text-cyan-300",
  },
];

function Panel({ children, className = "" }) {
  return (
    <section
      className={`rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-slate-900/95 via-slate-900/85 to-cyan-950/30 p-6 shadow-[0_12px_45px_rgba(0,0,0,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_18px_55px_rgba(8,145,178,0.12)] ${className}`}
    >
      {children}
    </section>
  );
}

function SectionHeading({ icon: Icon, eyebrow, title, description }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 text-cyan-400">
        <Icon size={19} />
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-2 text-xl font-bold text-white md:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

function RetinalAnatomy() {
  return (
    <svg
      viewBox="0 0 520 340"
      className="w-full"
      role="img"
      aria-label="Simplified educational retinal anatomy illustration"
    >
      <defs>
        <radialGradient id="retinaBg">
          <stop offset="0%" stopColor="#e99a52" />
          <stop offset="100%" stopColor="#8f3d25" />
        </radialGradient>
      </defs>

      <ellipse
        cx="260"
        cy="170"
        rx="220"
        ry="145"
        fill="url(#retinaBg)"
        stroke="#f5b66c"
        strokeWidth="3"
      />
      <circle
        cx="115"
        cy="168"
        r="27"
        fill="#f6d77d"
        stroke="#ffe6a8"
        strokeWidth="3"
      />
      <circle cx="330" cy="170" r="17" fill="#71321f" opacity="0.65" />
      <circle
        cx="330"
        cy="170"
        r="28"
        fill="none"
        stroke="#f5bd71"
        strokeDasharray="4 5"
      />

      <g
        fill="none"
        stroke="#7c1f20"
        strokeWidth="3"
        strokeLinecap="round"
      >
        <path d="M115 168 C175 150 205 130 255 95 S350 65 425 52" />
        <path d="M115 168 C180 190 220 210 270 250 S355 280 420 295" />
        <path d="M115 168 C180 160 230 170 300 165 S390 145 450 130" />
        <path d="M115 168 C170 135 180 95 205 60" />
        <path d="M115 168 C170 205 190 245 210 285" />
        <path d="M235 110 C270 115 285 130 300 150" />
        <path d="M245 225 C270 210 290 195 310 180" />
        <path d="M340 80 C365 100 390 110 425 112" />
        <path d="M345 260 C375 235 400 225 435 220" />
      </g>

      <g
        fill="none"
        stroke="#e99a83"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M115 168 C175 150 205 130 255 95 S350 65 425 52" />
        <path d="M115 168 C180 190 220 210 270 250 S355 280 420 295" />
      </g>

      <g fill="#f8fafc" fontSize="13" fontWeight="600">
        <text x="52" y="105">Optic disc</text>
        <path d="M105 110 L115 140" stroke="#f8fafc" fill="none" />
        <text x="340" y="145">Macula</text>
        <path d="M337 150 L330 160" stroke="#f8fafc" fill="none" />
        <text x="370" y="32">Retinal vessels</text>
        <path d="M400 38 L385 65" stroke="#f8fafc" fill="none" />
      </g>
    </svg>
  );
}

export default function ResearchAnalytics() {
  const [selectedStage, setSelectedStage] = useState(0);
  const [selectedLesion, setSelectedLesion] = useState(0);

  const stage = stages[selectedStage];
  const lesion = lesions[selectedLesion];

  return (
    <main className="relative min-h-screen space-y-10 overflow-hidden bg-[#070d19] p-4 text-slate-100 md:p-8 lg:p-10">
      <header className="group relative overflow-hidden rounded-[2rem] border border-cyan-300/25 bg-gradient-to-br from-[#163650] via-[#102033] to-[#101827] p-7 shadow-[0_20px_70px_rgba(8,145,178,0.12)] transition-all duration-500 hover:border-cyan-200/40 md:p-10">
        <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
            RetinaVision · Interactive Research Lab
          </p>

          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white md:text-4xl">
            Understanding the retina and diabetic retinopathy
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            Explore retinal structures, characteristic lesions, disease
            severity and the image-classification workflow behind this project.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-200">
              5 clinical grades
            </span>
            <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-200">
              Retinal image education
            </span>
            <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-200">
              CNN workflow
            </span>
          </div>
        </div>
      </header>

      <Panel>
        <SectionHeading
          icon={ScanEye}
          eyebrow="01 · Clinical image learning"
          title="Diabetic retinopathy stage explorer"
          description="Select a grade to view the corresponding retinal image from your test dataset and explore its clinical classification."
        />

        <div className="grid grid-cols-5 gap-2">
          {stages.map((item, index) => (
            <button
              key={item.grade}
              onClick={() => setSelectedStage(index)}
              className={`rounded-xl border p-3 text-center transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-lg hover:shadow-cyan-950/40 ${
                selectedStage === index
                  ? "border-cyan-300 bg-cyan-400/15 text-cyan-200 shadow-lg shadow-cyan-950/30"
                  : "border-slate-700 bg-slate-900 text-slate-400 hover:border-cyan-400/60"
              }`}
            >
              <span className="block text-xl font-bold">{item.grade}</span>
              <span className="mt-1 hidden text-xs sm:block">
                {item.name}
              </span>
              <span className="mt-1 block text-[10px] sm:hidden">
                Grade
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div className="group overflow-hidden rounded-2xl border border-cyan-500/30 bg-black shadow-xl shadow-cyan-950/20">
            <div className="relative flex min-h-64 items-center justify-center overflow-hidden bg-[#050914] p-3">
              <img
                key={stage.grade}
                src={`/images/dr-stages/grade-${stage.grade}.png`}
                alt={`Your test dataset retinal image for Grade ${stage.grade} - ${stage.name}`}
                className="h-full min-h-56 max-h-[420px] w-full object-contain transition-all duration-500 group-hover:scale-105"
              />

              <div className="absolute left-4 top-4 rounded-full border border-cyan-300/30 bg-slate-950/80 px-3 py-1 text-xs font-semibold text-cyan-200 backdrop-blur">
                TEST DATASET · GRADE {stage.grade}
              </div>
            </div>

            <div className="border-t border-slate-800 bg-slate-950 p-3">
              <p className="text-xs text-slate-400">
                Representative retinal fundus photograph selected from your
                project's test images. It illustrates the dataset example for
                the selected grade and is not a diagnostic interpretation.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-all duration-300">
            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Grade {stage.grade} · {stage.type}
            </p>

            <h3 className="mt-2 text-2xl font-bold text-white">
              {stage.name}
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              {stage.description}
            </p>

            <h4 className="mt-5 text-sm font-semibold text-white">
              Typical clinical features
            </h4>

            <ul className="mt-3 space-y-2">
              {stage.signs.map((sign) => (
                <li key={sign} className="flex gap-2 text-sm text-slate-300">
                  <span className="text-cyan-400">•</span>
                  {sign}
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
              <p className="text-xs font-semibold text-cyan-300">
                Clinical context
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {stage.clinical}
              </p>
            </div>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          icon={Eye}
          eyebrow="02 · Retinal structures"
          title="Explore retinal anatomy"
          description="A simplified educational diagram showing important structures examined during retinal assessment."
        />

        <div className="grid items-center gap-5 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl border border-slate-700 bg-[#0b1422] p-3">
            <RetinalAnatomy />
            <p className="pb-2 text-center text-xs text-slate-500">
              Simplified schematic illustration — not a clinical fundus image
            </p>
          </div>

          <div className="space-y-3">
            {[
              [
                "Optic disc",
                "The point where the optic nerve exits the eye; major retinal vessels emerge here.",
              ],
              [
                "Macula",
                "The central retinal region responsible for detailed central vision.",
              ],
              [
                "Retinal vessels",
                "Arteries and veins supply and drain the retinal tissue.",
              ],
              [
                "Fovea",
                "The central part of the macula, responsible for high-acuity vision.",
              ],
            ].map(([name, description]) => (
              <div
                key={name}
                className="rounded-xl border border-slate-800 bg-slate-900 p-4 transition hover:border-cyan-500/40"
              >
                <h3 className="font-semibold text-cyan-300">{name}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          icon={Microscope}
          eyebrow="03 · Lesion reference"
          title="Recognising retinal lesions"
          description="Select a lesion to read about its appearance and relevance to diabetic retinopathy grading."
        />

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {lesions.map((item, index) => (
            <button
              key={item.name}
              onClick={() => setSelectedLesion(index)}
              className={`rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-950/40 ${
                selectedLesion === index
                  ? "border-cyan-400 bg-cyan-400/10 shadow-lg shadow-cyan-950/20"
                  : "border-slate-700 bg-slate-900 hover:border-slate-500"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-2xl ${item.color}`}>
                  {item.symbol}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500">
                  {item.category}
                </span>
              </div>

              <h3 className="mt-3 font-semibold text-white">{item.name}</h3>
              <p className="mt-1 text-xs text-slate-400">
                {item.appearance}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Selected lesion
          </p>
          <h3 className="mt-2 text-xl font-bold text-white">{lesion.name}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-300">
            {lesion.explanation}
          </p>
          <p className="mt-3 text-xs text-cyan-200">{lesion.grade}</p>
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          icon={Activity}
          eyebrow="04 · Disease education"
          title="How diabetic retinopathy can progress"
          description="A conceptual overview of the recognised severity categories. This is not a prediction of how an individual patient's disease will progress."
        />

        <div className="relative space-y-3">
          {stages.map((item, index) => (
            <button
              key={item.grade}
              onClick={() => setSelectedStage(index)}
              className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition duration-300 hover:translate-x-1 ${
                selectedStage === index
                  ? "border-cyan-400 bg-cyan-400/10"
                  : "border-slate-800 bg-slate-900 hover:border-slate-600"
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-800 font-bold text-cyan-300">
                {item.grade}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-white">
                  {item.name}
                </span>
                <span className="mt-1 block text-xs text-slate-400">
                  {item.type}
                </span>
              </span>

              <ChevronRight className="shrink-0 text-slate-500" size={18} />
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
          <Info className="mt-0.5 shrink-0 text-amber-300" size={18} />
          <p className="text-xs leading-6 text-slate-300">
            Not every person progresses through every stage. Progression,
            stability and regression of visible lesions depend on multiple
            clinical factors and treatment. This educational sequence is not
            a patient-specific forecast.
          </p>
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          icon={BrainCircuit}
          eyebrow="05 · Model interpretation"
          title="Inside the CNN classification pipeline"
          description="How the project's EfficientNet-B0 image classifier processes a retinal photograph and produces a DR grade."
        />

        <div className="grid gap-3 md:grid-cols-4">
          {[
            [
              "01",
              "Input image",
              "A retinal fundus photograph is supplied to the model.",
            ],
            [
              "02",
              "Preprocessing",
              "The image is cropped, resized to 224 × 224 and normalised.",
            ],
            [
              "03",
              "Feature extraction",
              "EfficientNet-B0 extracts visual features from the image.",
            ],
            [
              "04",
              "Grade output",
              "The classifier returns one of five DR grade categories.",
            ],
          ].map(([number, title, description], index) => (
            <div
              key={number}
              className="relative rounded-xl border border-slate-700 bg-slate-900 p-4 transition hover:border-cyan-500/50"
            >
              <span className="text-xs font-bold text-cyan-400">{number}</span>
              <h3 className="mt-3 font-semibold text-white">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                {description}
              </p>

              {index !== 3 && (
                <ChevronRight className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-cyan-400 md:block" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <div className="flex items-center gap-2 text-cyan-300">
              <Layers3 size={18} />
              <h3 className="font-semibold">Image preparation</h3>
            </div>

            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>• Black-border cropping</li>
              <li>• Resize to 224 × 224 pixels</li>
              <li>• ImageNet mean and standard deviation normalisation</li>
              <li>• Five output categories (Grades 0–4)</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
            <div className="flex items-center gap-2 text-cyan-300">
              <Network size={18} />
              <h3 className="font-semibold">Two-stage project design</h3>
            </div>

            <p className="mt-3 text-sm leading-7 text-slate-300">
              The CNN receives the retinal image and predicts its grade.
              The language model receives only the predicted grade and
              confidence value to generate a clinical-style report. The
              language model does not inspect the retinal photograph.
            </p>
          </div>
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          icon={ShieldAlert}
          eyebrow="06 · Responsible interpretation"
          title="Research scope and limitations"
          description="Important boundaries for interpreting the outputs of this prototype."
        />

        <div className="grid gap-3 md:grid-cols-2">
          {[
            [
              "Classification is not diagnosis",
              "The CNN output is an experimental prediction and must not replace examination by an eye-care professional.",
            ],
            [
              "No lesion localisation",
              "The model's grade output alone does not establish the exact location of individual retinal lesions.",
            ],
            [
              "LLM input is limited",
              "The report-generation model receives grade and confidence, not the retinal image or verified lesion annotations.",
            ],
            [
              "Image quality matters",
              "Blur, illumination, camera differences and image quality can affect automated classification.",
            ],
          ].map(([title, description]) => (
            <div
              key={title}
              className="rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <h3 className="font-semibold text-amber-200">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel>
        <SectionHeading
          icon={BookOpen}
          eyebrow="07 · Further reading"
          title="Clinical and educational references"
          description="Sources for learning about diabetic retinopathy grading and retinal image interpretation."
        />

        <div className="space-y-3">
          <a
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7942107/"
            target="_blank"
            rel="noreferrer"
            className="block rounded-xl border border-slate-700 bg-slate-900 p-4 transition hover:border-cyan-400"
          >
            <span className="font-semibold text-cyan-300">
              DR screening guidelines in India
            </span>
            <p className="mt-1 text-xs text-slate-400">
              AIOS and VRSI consensus statement on diabetic retinopathy screening.
            </p>
          </a>

          <a
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8547660/"
            target="_blank"
            rel="noreferrer"
            className="block rounded-xl border border-slate-700 bg-slate-900 p-4 transition hover:border-cyan-400"
          >
            <span className="font-semibold text-cyan-300">
              Clinical grading criteria
            </span>
            <p className="mt-1 text-xs text-slate-400">
              Research reference on diabetic retinopathy severity classification.
            </p>
          </a>

          <a
            href="https://www.zh.ch/de/wirtschaft-arbeit/wirtschaftsstandort/innovation-sandbox/phase-ii/digitale-augenklinik/1-behandlung-der-diabetischen-retinopathie.html"
            target="_blank"
            rel="noreferrer"
            className="block rounded-xl border border-slate-700 bg-slate-900 p-4 transition hover:border-cyan-400"
          >
            <span className="font-semibold text-cyan-300">
              Retinal stage image reference
            </span>
            <p className="mt-1 text-xs text-slate-400">
              Educational fundus photographs illustrating DR severity grades.
            </p>
          </a>
        </div>
      </Panel>

      <footer className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5">
        <p className="text-sm font-semibold text-amber-200">
          Educational research prototype
        </p>

        <p className="mt-2 text-xs leading-6 text-slate-400">
          This page provides educational information about diabetic
          retinopathy. Its illustrations and descriptions are not a substitute
          for clinical examination, diagnosis or treatment by a qualified
          ophthalmologist.
        </p>
      </footer>
    </main>
  );
}