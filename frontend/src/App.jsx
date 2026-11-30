
import { useState } from "react";
import { motion } from "framer-motion";

import Overview from "./pages/Overview";
import ImageAnalysis from "./pages/ImageAnalysis";
import ResearchAnalyticsPage from "./pages/ResearchAnalytics";
import HistoryPage from "./pages/History";
import ReportAI from "./pages/ReportAI";

import {
  ChartNoAxesCombined,
  CircleHelp,
  Clock3,
  FileText,
  FlaskConical,
  History,
  Image as ImageIcon,
  LayoutDashboard,
  Menu,
  Moon,
  MoreHorizontal,
  Search,
  Settings,
  ShieldCheck,
  Eye,
  X,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Image Analysis", icon: ImageIcon },
  { name: "AI Reports", icon: FileText },
  { name: "Research Analytics", icon: ChartNoAxesCombined },
  { name: "History", icon: History },
  { name: "Settings", icon: Settings },
];

function AIReports({ onReportsGenerated }) {
  const [grade, setGrade] = useState("2");
  const [confidence, setConfidence] = useState("54.46");
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState(null);
  const [error, setError] = useState("");

  const strategies = [
    ["zero_shot", "Zero-shot"],
    ["few_shot", "Few-shot"],
    ["chain_of_thought", "Chain-of-Thought"],
    ["template_constrained", "Template-Constrained"],
    ["safety_constrained", "Safety-Constrained"],
  ];

  const stages = [
    "No DR",
    "Mild",
    "Moderate",
    "Severe",
    "Proliferative",
  ];

  const generateReports = async () => {
    setLoading(true);
    setError("");
    setReports(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/generate-reports",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            grade: Number(grade),
            stage: stages[Number(grade)],
            confidence: Number(confidence),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Report generation failed.");
      }

      setReports(data.reports);

      onReportsGenerated({
        prediction: data.prediction,
        reports: data.reports,
      });
    } catch (err) {
      setError(err.message || "Could not connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-teal-400">
          Gemini-powered generation
        </p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          AI Reports
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Generate and compare reports using five prompting strategies.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#111c2e] p-6">
        <h3 className="font-semibold text-white">
          Prediction details
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          Enter the CNN prediction to generate five reports.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <div>
            <label className="text-sm text-slate-400">
              DR Grade
            </label>

            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0b1627] p-3 text-white"
            >
              {stages.map((stage, index) => (
                <option key={index} value={index}>
                  {index} — {stage}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-slate-400">
              Confidence (%)
            </label>

            <input
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={confidence}
              onChange={(e) => setConfidence(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-700 bg-[#0b1627] p-3 text-white"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={generateReports}
              disabled={
                loading ||
                confidence === "" ||
                Number(confidence) < 0 ||
                Number(confidence) > 100
              }
              className="w-full rounded-xl bg-teal-400 p-3 font-semibold text-slate-950 transition hover:bg-teal-300 disabled:opacity-50"
            >
              {loading ? "Generating reports..." : "Generate 5 Reports"}
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {reports && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">
              Generated Reports
            </h3>

            <span className="text-sm text-teal-300">
              {Object.keys(reports).length} / 5 generated
            </span>
          </div>

          <div className="grid gap-4">
            {strategies.map(([key, label]) => (
              <div
                key={key}
                className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5"
              >
                <h4 className="mb-3 font-semibold text-teal-300">
                  {label}
                </h4>

                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-300">
                  {typeof reports[key] === "string"
                    ? reports[key]
                    : reports[key]?.report ||
                      reports[key]?.text ||
                      "Report unavailable."}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs leading-5 text-slate-500">
        Research and educational prototype only. Generated reports are not
        medical diagnoses and require review by a qualified eye-care professional.
      </p>
    </div>
  );
}

function PlaceholderPage({ title, description, icon: Icon }) {
  return (
    <div>
      <p className="text-sm text-teal-400">
        RetinaAI workspace
      </p>

      <h2 className="mt-2 text-3xl font-bold text-white">
        {title}
      </h2>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-[#111c2e] p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-400/10 text-teal-300">
          <Icon size={30} />
        </div>

        <h3 className="mt-5 text-lg font-semibold text-white">
          {title} workspace
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-400">
          {description}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-700 px-3 py-1.5 text-xs text-slate-400">
          <Clock3 size={13} />
          Section ready for development
        </span>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [researchData, setResearchData] = useState(null);

  const pageDescriptions = {
    "AI Reports":
      "Generate and compare clinical-style reports using five different prompting strategies.",
    "Research Analytics":
      "Explore research findings, analysis and diabetic retinopathy information.",
    History:
      "Review previous retinal image analyses and generated reports.",
    Settings:
      "Manage application preferences and backend configuration.",
  };

  const pageIcons = {
    "AI Reports": FileText,
    "Research Analytics": FlaskConical,
    History,
    Settings,
  };

  const renderPage = () => {
    if (active === "Overview") {
      return <Overview setPage={setActive} />;
    }

    if (active === "Image Analysis") {
      return <ImageAnalysis />;
    }

   if (active === "AI Reports") {
  return <ReportAI />;
}

    if (active === "Research Analytics") {
      return <ResearchAnalyticsPage />;
    }

    if (active === "History") {
      return <HistoryPage />;
    }

    return (
      <PlaceholderPage
        title={active}
        description={pageDescriptions[active]}
        icon={pageIcons[active] || CircleHelp}
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-slate-100">

      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-800 bg-[#0d1728] transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-[78px] items-center gap-3 border-b border-slate-800 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 text-slate-950">
            <Eye size={23} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-wide text-white">
              Retina<span className="text-teal-400">AI</span>
            </h1>

            <p className="text-[10px] tracking-[0.18em] text-slate-500">
              CLINICAL INTELLIGENCE
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto text-slate-400 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pt-7">
          <p className="px-3 text-[10px] font-semibold tracking-[0.18em] text-slate-500">
            WORKSPACE
          </p>

          <nav className="mt-3 space-y-1">
            {navigation.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => {
                  setActive(name);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  active === name
                    ? "bg-teal-400/10 font-semibold text-teal-300"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-white"
                }`}
              >
                <Icon size={18} />

                {name}

                {name === "Image Analysis" && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-400" />
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-teal-500/15 bg-teal-500/5 p-4">
            <div className="flex items-center gap-2 text-teal-300">
              <ShieldCheck size={17} />
              <span className="text-xs font-semibold">
                Research Prototype
              </span>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              AI-assisted diabetic retinopathy grading and report generation.
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3 border-t border-slate-800 px-2 pt-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-teal-300">
              R
            </div>

            <div>
              <p className="text-sm font-medium text-slate-200">
                Researcher
              </p>
              <p className="text-xs text-slate-500">
                Project workspace
              </p>
            </div>

            <MoreHorizontal size={18} className="ml-auto text-slate-500" />
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:pl-[260px]">

        {/* HEADER */}
        <header className="sticky top-0 z-20 flex h-[78px] items-center justify-between border-b border-slate-800 bg-[#0b1120]/90 px-5 backdrop-blur-xl md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-slate-300 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-xs text-slate-500">
                RetinaAI / Workspace
              </p>

              <p className="mt-1 text-sm font-semibold text-white">
                {active}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-800 bg-[#111c2e] px-3 py-2 sm:flex">
              <Search size={15} className="text-slate-500" />
              <span className="text-xs text-slate-500">
                Research workspace
              </span>
            </div>

            <button
              title="Appearance"
              className="rounded-xl border border-slate-800 p-2.5 text-slate-400 hover:text-white"
            >
              <Moon size={17} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-teal-400/30 bg-teal-400/10 text-sm font-bold text-teal-300">
              R
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mx-auto max-w-[1500px] p-5 md:p-8"
        >
          {renderPage()}
        </motion.div>

        {/* FOOTER */}
        <footer className="border-t border-slate-800 px-6 py-5 text-center text-xs text-slate-600">
          RetinaAI · Diabetic Retinopathy Report Generation · Research Prototype
        </footer>
      </main>
    </div>
  );
}

export default App;
