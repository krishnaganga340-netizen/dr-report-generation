
import { motion } from "framer-motion";
import {
  Activity,
  BrainCircuit,
  Database,
  FileText,
  CheckCircle2,
  Image as ImageIcon,
  Upload,
  ShieldCheck,
  SlidersHorizontal,
  Workflow,
  Microscope,
  Cpu,
  BookOpen,
  Target,
  Layers3,
  ClipboardCheck,
  ArrowDown,
  FlaskConical,
  Code2,
  Stethoscope,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const strategyData = [
  { strategy: "Zero-shot", completeness: 4.4, readability: 4.84, consistency: 4.9, safety: 3.3 },
  { strategy: "Few-shot", completeness: 3.98, readability: 4.98, consistency: 4.0, safety: 5.0 },
  { strategy: "Chain-of-Thought", completeness: 4.14, readability: 4.76, consistency: 4.51, safety: 2.74 },
  { strategy: "Template", completeness: 4.98, readability: 4.96, consistency: 4.9, safety: 4.68 },
  { strategy: "Safety-Constrained", completeness: 4.46, readability: 4.74, consistency: 4.48, safety: 4.36 },
];

const workflow = [
  {
    number: "01",
    title: "Dataset Collection",
    description:
      "Collect retinal fundus images and their corresponding diabetic retinopathy grade labels.",
    icon: Database,
    color: "text-blue-300",
    bg: "bg-blue-400/10",
  },
  {
    number: "02",
    title: "Image Preparation",
    description:
      "Prepare the retinal images for model input through the project's preprocessing workflow.",
    icon: Layers3,
    color: "text-violet-300",
    bg: "bg-violet-400/10",
  },
  {
    number: "03",
    title: "CNN Classification",
    description:
      "The EfficientNet-B0 model analyses the retinal image and predicts one of five DR grades.",
    icon: BrainCircuit,
    color: "text-cyan-300",
    bg: "bg-cyan-400/10",
  },
  {
    number: "04",
    title: "Prediction Output",
    description:
      "The model provides a predicted grade, disease stage and confidence score.",
    icon: Activity,
    color: "text-teal-300",
    bg: "bg-teal-400/10",
  },
  {
    number: "05",
    title: "Prompt-Based Generation",
    description:
      "The predicted grade and confidence are supplied to the language model using five prompting strategies.",
    icon: FlaskConical,
    color: "text-amber-300",
    bg: "bg-amber-400/10",
  },
  {
    number: "06",
    title: "Clinical-Style Reports",
    description:
      "The language model generates structured text reports based on the supplied prediction information.",
    icon: FileText,
    color: "text-emerald-300",
    bg: "bg-emerald-400/10",
  },
  {
    number: "07",
    title: "Report Evaluation",
    description:
      "Generated reports can be assessed for completeness, readability, consistency, unsupported content and medical safety.",
    icon: ClipboardCheck,
    color: "text-pink-300",
    bg: "bg-pink-400/10",
  },
];

function SectionHeading({ eyebrow, title, description, icon: Icon }) {
  return (
    <div className="mb-5">
      <div className="flex items-center gap-2 text-teal-300">
        {Icon && <Icon size={17} />}
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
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

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <div className={`rounded-xl p-2 ${color}`}>
          <Icon size={19} />
        </div>
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-white">
        {value}
      </p>
      <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
    </motion.div>
  );
}

function InfoCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
        <Icon size={21} />
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
    </div>
  );
}

export default function Overview({ setPage }) {
  return (
    <div className="space-y-10">

      {/* PROJECT INTRODUCTION */}
      <section className="relative overflow-hidden rounded-3xl border border-teal-400/20 bg-gradient-to-br from-[#123b4b] via-[#10283b] to-[#111c2e] p-7 shadow-xl md:p-10">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/10 px-3 py-1.5 text-xs font-semibold text-teal-200">
            <Microscope size={15} />
            FINAL YEAR RESEARCH PROJECT
          </div>

          <h1 className="mt-6 max-w-4xl text-3xl font-bold leading-tight text-white md:text-5xl">
            Prompt-Driven Clinical Report Generation from CNN-Based Diabetic
            Retinopathy Grading
          </h1>

          <p className="mt-3 text-lg font-medium text-teal-200">
            A Comparative Study of Prompting Strategies
          </p>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            This project combines convolutional neural network-based diabetic
            retinopathy grading with large language model-based clinical-style
            report generation. It investigates how different prompting
            strategies influence the quality, consistency and safety of
            generated reports.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => setPage("Image Analysis")}
              className="flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
            >
              <Upload size={17} />
              Start Image Analysis
            </button>

            <button
              onClick={() => setPage("AI Reports")}
              className="flex items-center gap-2 rounded-xl border border-slate-500/50 bg-slate-900/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <FileText size={17} />
              Generate AI Reports
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-black/10 p-4">
              <p className="text-xs text-slate-400">CNN Architecture</p>
              <p className="mt-1 font-semibold text-white">EfficientNet-B0</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/10 p-4">
              <p className="text-xs text-slate-400">Classification</p>
              <p className="mt-1 font-semibold text-white">5 DR Grades</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/10 p-4">
              <p className="text-xs text-slate-400">Report Generation</p>
              <p className="mt-1 font-semibold text-white">5 Prompt Strategies</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT OBJECTIVES */}
      <section>
        <SectionHeading
          eyebrow="Research foundation"
          title="Project Objectives"
          description="The main goal is to study the integration of CNN-based retinal image grading and prompt-driven clinical-style report generation."
          icon={Target}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <InfoCard
            icon={Database}
            title="Retinal Image Dataset"
            description="Use labelled retinal fundus images as the input data for diabetic retinopathy classification."
          />
          <InfoCard
            icon={BrainCircuit}
            title="Automated Grading"
            description="Use an EfficientNet-B0 CNN model to classify images into five diabetic retinopathy grades."
          />
          <InfoCard
            icon={FileText}
            title="Clinical-Style Text"
            description="Generate text reports using prediction information and different prompting strategies."
          />
          <InfoCard
            icon={ClipboardCheck}
            title="Comparative Evaluation"
            description="Study report quality, consistency, unsupported claims and medical safety."
          />
        </div>
      </section>

      {/* COMPLETE PROJECT WORKFLOW */}
      <section>
        <SectionHeading
          eyebrow="End-to-end methodology"
          title="Complete Project Workflow"
          description="The complete research pipeline, starting from retinal image collection and ending with the evaluation of AI-generated reports."
          icon={Workflow}
        />

        <div className="rounded-3xl border border-slate-800 bg-[#0d192b] p-5 md:p-7">
          <div className="mb-6 rounded-2xl border border-blue-400/20 bg-blue-400/5 p-4 text-center">
            <Database className="mx-auto text-blue-300" size={25} />
            <h3 className="mt-2 font-semibold text-white">Retinal Image Dataset</h3>
            <p className="mt-1 text-xs text-slate-400">
              Fundus images with DR grade labels
            </p>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="text-slate-500" size={22} />
          </div>

          <div className="my-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-violet-400/20 bg-violet-400/5 p-4 text-center">
              <Layers3 className="mx-auto text-violet-300" size={23} />
              <p className="mt-2 font-semibold text-white">Image Preparation</p>
              <p className="mt-1 text-xs text-slate-400">
                Preprocessing and model input
              </p>
            </div>
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-center">
              <BrainCircuit className="mx-auto text-cyan-300" size={23} />
              <p className="mt-2 font-semibold text-white">EfficientNet-B0 CNN</p>
              <p className="mt-1 text-xs text-slate-400">
                Retinal image classification
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="text-slate-500" size={22} />
          </div>

          <div className="my-4 rounded-2xl border border-teal-400/20 bg-teal-400/5 p-5 text-center">
            <Activity className="mx-auto text-teal-300" size={25} />
            <h3 className="mt-2 font-semibold text-white">
              CNN Prediction Output
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Predicted DR grade + disease stage + confidence score
            </p>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="text-slate-500" size={22} />
          </div>

          <div className="my-4 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-center">
            <FlaskConical className="mx-auto text-amber-300" size={25} />
            <h3 className="mt-2 font-semibold text-white">
              Prompt-Based Language Model
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Receives grade and confidence information, not the retinal image
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {["Zero-shot", "Few-shot", "Chain-of-Thought", "Template-Constrained", "Safety-Constrained"].map((name) => (
                <div key={name} className="rounded-lg border border-amber-300/20 bg-black/10 px-2 py-3 text-xs text-amber-100">
                  {name}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <ArrowDown className="text-slate-500" size={22} />
          </div>

          <div className="my-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4 text-center">
              <FileText className="mx-auto text-emerald-300" size={23} />
              <p className="mt-2 font-semibold text-white">Generated Reports</p>
              <p className="mt-1 text-xs text-slate-400">
                Five prompting approaches
              </p>
            </div>
            <div className="rounded-xl border border-pink-400/20 bg-pink-400/5 p-4 text-center">
              <ClipboardCheck className="mx-auto text-pink-300" size={23} />
              <p className="mt-2 font-semibold text-white">Report Evaluation</p>
              <p className="mt-1 text-xs text-slate-400">
                Quality and medical safety assessment
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/70 p-4 text-center">
            <CheckCircle2 className="mx-auto text-teal-300" size={23} />
            <p className="mt-2 font-semibold text-white">Comparative Research Findings</p>
            <p className="mt-1 text-xs text-slate-400">
              Analyse the strengths and limitations of the prompting approaches
            </p>
          </div>
        </div>
      </section>

      {/* WORKFLOW DETAILS */}
      <section>
        <SectionHeading
          eyebrow="Methodology explained"
          title="Project Stages"
          description="A closer look at the seven stages of the proposed research workflow."
          icon={Layers3}
        />

        <div className="space-y-3">
          {workflow.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="flex gap-4 rounded-2xl border border-slate-800 bg-[#111c2e] p-5"
              >
                <div className="flex flex-col items-center gap-2">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${step.bg} ${step.color}`}>
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* DATASET */}
      <section>
        <SectionHeading
          eyebrow="Stage 01"
          title="Dataset and Image Preparation"
          description="The research begins with labelled retinal fundus images, which are prepared for CNN-based classification."
          icon={Database}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5">
            <h3 className="font-semibold text-white">Dataset overview</h3>
            <div className="mt-4 space-y-4">
              {[
                ["Image type", "Retinal fundus photographs"],
                ["Task", "Diabetic retinopathy grading"],
                ["Number of classes", "5 grades"],
                ["Experiment sample", "50 test cases"],
                ["Label range", "Grade 0 to Grade 4"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-3 border-b border-slate-800 pb-3 last:border-0">
                  <span className="text-sm text-slate-400">{label}</span>
                  <span className="text-right text-sm font-medium text-slate-200">{value}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              The exact dataset name, total image count and train/validation/test
              split should be added from the actual dataset configuration.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5">
            <h3 className="font-semibold text-white">Five DR classification grades</h3>
            <div className="mt-4 space-y-3">
              {[
                ["Grade 0", "No DR", "No diabetic retinopathy"],
                ["Grade 1", "Mild", "Mild non-proliferative DR"],
                ["Grade 2", "Moderate", "Moderate non-proliferative DR"],
                ["Grade 3", "Severe", "Severe non-proliferative DR"],
                ["Grade 4", "Proliferative", "Proliferative diabetic retinopathy"],
              ].map(([grade, stage, description]) => (
                <div key={grade} className="flex items-center gap-3 rounded-xl bg-slate-900/70 p-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 text-sm font-bold text-teal-300">
                    {grade.replace("Grade ", "")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{stage}</p>
                    <p className="text-xs text-slate-500">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CNN MODEL */}
      <section>
        <SectionHeading
          eyebrow="Stage 02"
          title="CNN Model and Classification"
          description="The CNN performs the image-based grading task and produces a prediction that becomes the input for the report-generation stage."
          icon={BrainCircuit}
        />

        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard
            icon={Cpu}
            title="EfficientNet-B0"
            description="The convolutional neural network architecture used for diabetic retinopathy image classification."
          />
          <InfoCard
            icon={Target}
            title="Five-Class Prediction"
            description="The model predicts one of five diabetic retinopathy grades, from Grade 0 through Grade 4."
          />
          <InfoCard
            icon={Activity}
            title="Confidence Score"
            description="The prediction output includes a confidence value alongside the predicted grade and stage."
          />
        </div>

        <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-5">
          <h3 className="font-semibold text-cyan-200">Model performance</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Final CNN test accuracy</p>
              <p className="mt-1 text-3xl font-bold text-white">77.8%</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Separate 50-case sample result</p>
              <p className="mt-1 text-3xl font-bold text-white">70%</p>
              <p className="mt-1 text-xs text-slate-500">35 correct predictions out of 50</p>
            </div>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-400">
            These are two different evaluation results and should not be treated
            as the same test set or metric.
          </p>
        </div>
      </section>

      {/* REPORT GENERATION */}
      <section>
        <SectionHeading
          eyebrow="Stage 03"
          title="Prompt-Driven Clinical Report Generation"
          description="The language model receives the CNN prediction information and generates clinical-style text using five different prompting strategies."
          icon={FileText}
        />

        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
          <div className="flex items-center gap-3">
            <BrainCircuit className="text-amber-300" size={24} />
            <div>
              <h3 className="font-semibold text-white">Two-stage AI architecture</h3>
              <p className="text-xs text-slate-400">CNN grading followed by language generation</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-cyan-300/20 bg-slate-950/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Stage 1 · CNN</p>
              <h4 className="mt-2 font-semibold text-white">Image classification</h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Receives the retinal image and predicts the DR grade, stage and confidence.
              </p>
            </div>
            <div className="rounded-xl border border-amber-300/20 bg-slate-950/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">Stage 2 · LLM</p>
              <h4 className="mt-2 font-semibold text-white">Text generation</h4>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Receives grade and confidence information to generate clinical-style reports.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-red-400/20 bg-red-400/5 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-red-200">
              <ShieldCheck size={17} />
              Important research design distinction
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              The language model does not receive the retinal image. Therefore,
              it cannot independently inspect the retina or verify image-specific
              lesions. Generated reports must remain grounded in the supplied
              grade and confidence information.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[
            ["Zero-shot", "Generate a report from the supplied prediction without examples."],
            ["Few-shot", "Use example input-output demonstrations to guide report generation."],
            ["Chain-of-Thought", "Use a reasoning-oriented prompt structure to guide the response."],
            ["Template-Constrained", "Guide the output using a predefined report structure."],
            ["Safety-Constrained", "Apply instructions designed to reduce unsupported or unsafe statements."],
          ].map(([title, description]) => (
            <div key={title} className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400/10 text-amber-300">
                <FileText size={18} />
              </div>
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIMENT STATISTICS */}
      <section>
        <SectionHeading
          eyebrow="Research experiment"
          title="Experiment Summary"
          description="The report-generation experiment compares five prompting strategies across the selected 50-case sample."
          icon={FlaskConical}
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Test Cases" value="50" subtitle="Images in the experiment sample" icon={ImageIcon} color="bg-blue-500/10 text-blue-400" />
          <StatCard title="Prompt Strategies" value="5" subtitle="Different prompting approaches" icon={FlaskConical} color="bg-amber-500/10 text-amber-400" />
          <StatCard title="Reports Generated" value="250" subtitle="50 cases × 5 strategies" icon={FileText} color="bg-teal-500/10 text-teal-400" />
          <StatCard title="Report Availability" value="100%" subtitle="250 of 250 report entries available" icon={CheckCircle2} color="bg-emerald-500/10 text-emerald-400" />
        </div>
      </section>

      {/* EVALUATION */}
      <section>
        <SectionHeading
          eyebrow="Stage 04"
          title="Report Evaluation Framework"
          description="The generated reports are evaluated across five dimensions to study their quality and potential safety concerns."
          icon={ClipboardCheck}
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <InfoCard
            icon={CheckCircle2}
            title="Completeness"
            description="Assesses whether the generated report includes the expected information."
          />
          <InfoCard
            icon={BookOpen}
            title="Readability"
            description="Assesses clarity, language quality and ease of understanding."
          />
          <InfoCard
            icon={Layers3}
            title="Consistency"
            description="Assesses whether the report remains consistent with the supplied prediction."
          />
          <InfoCard
            icon={ShieldCheck}
            title="Unsupported Content"
            description="Checks whether the report includes statements that are not supported by the supplied information."
          />
          <InfoCard
            icon={Stethoscope}
            title="Medical Safety"
            description="Assesses potentially misleading, inappropriate or unsafe medical statements."
          />
        </div>

        <div className="mt-5 rounded-2xl border border-slate-800 bg-[#111c2e] p-5">
          <h3 className="font-semibold text-white">Original evaluation scores</h3>
          <p className="mt-1 text-xs text-slate-400">Average scores · Scale: 1–5</p>
          <div className="mt-6 h-[330px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={strategyData} margin={{ top: 10, right: 8, left: -18, bottom: 35 }}>
                <CartesianGrid stroke="#263449" strokeDasharray="3 3" />
                <XAxis dataKey="strategy" stroke="#94a3b8" tick={{ fontSize: 10 }} angle={-15} textAnchor="end" interval={0} />
                <YAxis domain={[0, 5]} stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "#0b1627", border: "1px solid #334155", borderRadius: 10, color: "#fff" }} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
                <Bar dataKey="completeness" name="Completeness" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
                <Bar dataKey="readability" name="Readability" fill="#60a5fa" radius={[4, 4, 0, 0]} />
                <Bar dataKey="consistency" name="Consistency" fill="#a78bfa" radius={[4, 4, 0, 0]} />
                <Bar dataKey="safety" name="Medical Safety" fill="#fbbf24" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-500">
            These are the original experiment-level averages, not scores calculated
            from the latest individual image analysis.
          </p>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section>
        <SectionHeading
          eyebrow="Implementation"
          title="Technology Stack"
          description="The technologies used to implement the research prototype."
          icon={Code2}
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <InfoCard icon={Code2} title="Python" description="Used for the model and backend-side research implementation." />
          <InfoCard icon={BrainCircuit} title="EfficientNet-B0" description="CNN architecture used for retinal image grading." />
          <InfoCard icon={FlaskConical} title="Gemini" description="Language model used for prompt-driven report generation." />
          <InfoCard icon={Activity} title="FastAPI" description="Backend API used to connect the frontend with prediction and report-generation operations." />
          <InfoCard icon={Layers3} title="React + Vite" description="Frontend framework and development environment for the research dashboard." />
          <InfoCard icon={SlidersHorizontal} title="Tailwind CSS" description="Used for styling the dashboard and its interactive components." />
        </div>
      </section>

      {/* OUTCOMES AND LIMITATIONS */}
      <section>
        <SectionHeading
          eyebrow="Research conclusion"
          title="Project Outcomes and Limitations"
          description="The research explores the combined use of image classification and prompt-driven text generation while recognising the limitations of the system."
          icon={BookOpen}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
            <h3 className="flex items-center gap-2 font-semibold text-emerald-200">
              <CheckCircle2 size={19} />
              Project Outcomes
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>• CNN-based classification across five DR grades.</li>
              <li>• Prediction output containing grade, stage and confidence.</li>
              <li>• Five prompting strategies for clinical-style report generation.</li>
              <li>• A 250-report experiment across 50 test cases.</li>
              <li>• A comparative framework for report quality and safety.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
            <h3 className="flex items-center gap-2 font-semibold text-amber-200">
              <ShieldCheck size={19} />
              Research Limitations
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>• CNN predictions may contain classification errors.</li>
              <li>• The language model does not inspect the retinal image.</li>
              <li>• Generated text may contain unsupported statements.</li>
              <li>• Clinical-style reports require expert review.</li>
              <li>• The prototype is not a substitute for professional diagnosis.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* NAVIGATION SHORTCUTS */}
      <section>
        <SectionHeading
          eyebrow="Explore the application"
          title="Research Workspace"
          description="Move from the project overview to the working modules."
          icon={Workflow}
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            {
              title: "Image Analysis",
              description: "Upload a retinal image and view the CNN prediction.",
              icon: ImageIcon,
              page: "Image Analysis",
            },
            {
              title: "AI Reports",
              description: "Generate reports using five prompting strategies.",
              icon: FileText,
              page: "AI Reports",
            },
            {
              title: "Research Analytics",
              description: "Explore the additional research and analysis content.",
              icon: ChartNoAxesCombinedFallback,
              page: "Research Analytics",
            },
            {
              title: "History",
              description: "Review saved predictions and generated reports.",
              icon: ClipboardCheck,
              page: "History",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                onClick={() => setPage(item.page)}
                className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5 text-left transition hover:-translate-y-1 hover:border-teal-400/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
                  <Icon size={21} />
                </div>
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{item.description}</p>
                <span className="mt-4 inline-flex text-xs font-semibold text-teal-300">
                  Open section →
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* DISCLAIMER */}
      <footer className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
        <div className="flex items-center gap-2 text-amber-200">
          <ShieldCheck size={19} />
          <h3 className="font-semibold">Medical and Research Disclaimer</h3>
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          RetinaAI is a research and educational prototype. CNN predictions and
          AI-generated reports are not medical diagnoses. The language model
          generates text using the supplied prediction information and does not
          independently examine retinal images. All outputs require review by
          a qualified eye-care professional.
        </p>
      </footer>
    </div>
  );
}

// Keeps the navigation card icon local to this page.
function ChartNoAxesCombinedFallback(props) {
  return <FlaskConical {...props} />;
}
