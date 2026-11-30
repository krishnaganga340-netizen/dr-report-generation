
import { useEffect, useState } from "react";
import {
  FileText,
  Download,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

const API_URL = "http://127.0.0.1:8000";

const STRATEGIES = [
  "zero_shot",
  "few_shot",
  "chain_of_thought",
  "template_constrained",
  "safety_constrained",
];

const STRATEGY_NAMES = {
  zero_shot: "Zero-shot",
  few_shot: "Few-shot",
  chain_of_thought: "Chain-of-Thought",
  template_constrained: "Template-Constrained",
  safety_constrained: "Safety-Constrained",
};

function getReportText(report) {
  if (typeof report === "string") return report;

  if (report && typeof report === "object") {
    return (
      report.report ||
      report.generated_report ||
      report.text ||
      report.content ||
      report.output ||
      ""
    );
  }

  return "";
}

function downloadText(filename, content) {
  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
}

export default function ReportAI() {
  const [prediction, setPrediction] = useState(null);
  const [reports, setReports] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("latestPrediction");

      if (saved) {
        setPrediction(JSON.parse(saved));
      }
    } catch (err) {
      setError("Could not load the latest prediction.");
    }
  }, []);

  const generateReports = async () => {
    if (!prediction) {
      setError("Please analyse a retinal image first.");
      return;
    }

    const grade =
      prediction.grade ?? prediction.predicted_grade;

    const confidence = prediction.confidence;

    const stage =
      prediction.stage ||
      prediction.predicted_stage ||
      "Unknown";

    if (grade === undefined || confidence === undefined) {
      setError("Prediction grade or confidence is missing.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setReports({});

    const controller = new AbortController();

    const timeout = setTimeout(() => {
      controller.abort();
    }, 60000);

    try {
      const response = await fetch(
        `${API_URL}/generate-reports`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            grade,
            stage,
            confidence,
          }),
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          errorText || `Server error: ${response.status}`
        );
      }

      const data = await response.json();

      const received =
        data.reports ||
        data.generated_reports ||
        data.results ||
        data;

      const normalized = {};

      if (Array.isArray(received)) {
        received.forEach((item, index) => {
          const key =
            item.strategy ||
            item.prompt_strategy ||
            STRATEGIES[index];

          normalized[key] = getReportText(item);
        });
      } else if (
        received &&
        typeof received === "object"
      ) {
        Object.entries(received).forEach(([key, value]) => {
          normalized[key] = getReportText(value);
        });
      }

      const validReports = {};

      Object.entries(normalized).forEach(([key, value]) => {
        if (typeof value === "string" && value.trim()) {
          validReports[key] = value;
        }
      });

      if (Object.keys(validReports).length === 0) {
        throw new Error(
          "The server returned no valid report text."
        );
      }

      setReports(validReports);

      const now = new Date();

      const combinedReport = Object.entries(validReports)
        .map(
          ([key, value]) =>
            `===== ${STRATEGY_NAMES[key] || key} =====\n\n${value}`
        )
        .join("\n\n");

      const historyRecord = {
        id: `AI-${now.getTime()}`,
        grade,
        stage,
        confidence,
        strategy: "AI Generated Reports",
        report: combinedReport,
        reports: validReports,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        created_at: now.toISOString(),
      };

      let existingHistory = [];

      try {
        existingHistory = JSON.parse(
          localStorage.getItem("reportHistory") || "[]"
        );

        if (!Array.isArray(existingHistory)) {
          existingHistory = [];
        }
      } catch {
        existingHistory = [];
      }

      localStorage.setItem(
        "reportHistory",
        JSON.stringify([historyRecord, ...existingHistory])
      );

      const count = Object.keys(validReports).length;

      setMessage(
        `${count} of 5 reports generated and saved to History.`
      );
    } catch (err) {
      if (err.name === "AbortError") {
        setError(
          "Report generation took longer than 60 seconds. The backend may be slow. Please check your Python server."
        );
      } else {
        setError(err.message || "Could not generate reports.");
      }
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  const downloadAllReports = () => {
    const content = Object.entries(reports)
      .map(
        ([key, value]) =>
          `===== ${STRATEGY_NAMES[key] || key} =====\n\n${value}`
      )
      .join("\n\n");

    downloadText("DR_All_AI_Reports.txt", content);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-4 text-white sm:p-8">
      <div className="mx-auto max-w-6xl space-y-6">

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Clinical Report Generation
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            AI Generated Reports
          </h1>

          <p className="mt-2 text-slate-400">
            Generate and compare five AI prompting strategies
            using your latest CNN prediction.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Latest CNN Prediction
          </h2>

          {prediction ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">
                  Predicted DR Grade
                </p>

                <p className="mt-1 text-2xl font-bold text-cyan-400">
                  {prediction.grade ??
                    prediction.predicted_grade ??
                    "Not available"}
                </p>

                <p className="text-sm text-slate-400">
                  {prediction.stage ||
                    prediction.predicted_stage ||
                    ""}
                </p>
              </div>

              <div className="rounded-xl bg-slate-800 p-4">
                <p className="text-sm text-slate-400">
                  Prediction Confidence
                </p>

                <p className="mt-1 text-2xl font-bold text-cyan-400">
                  {prediction.confidence !== undefined
                    ? `${
                        Number(prediction.confidence) > 1
                          ? Number(prediction.confidence)
                          : Number(prediction.confidence) * 100
                      }%`
                    : "Not available"}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-slate-400">
              No prediction found. Analyse an image first.
            </p>
          )}

          <button
            onClick={generateReports}
            disabled={loading || !prediction}
            className="mt-5 flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="h-5 w-5 animate-spin" />
                Generating Reports...
              </>
            ) : (
              <>
                <FileText className="h-5 w-5" />
                Generate AI Reports
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="flex gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-red-300">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {message && (
          <div className="flex gap-3 rounded-xl border border-green-500/40 bg-green-500/10 p-4 text-green-300">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <p>{message}</p>
          </div>
        )}

        {Object.keys(reports).length > 0 && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-bold">
                Generated Reports
              </h2>

              <button
                onClick={downloadAllReports}
                className="flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950"
              >
                <Download className="h-4 w-4" />
                Download All Reports
              </button>
            </div>

            {STRATEGIES.map((key) => {
              const report = reports[key] || "";

              return (
                <div
                  key={key}
                  className="rounded-2xl border border-slate-700 bg-slate-900 p-5"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-cyan-300">
                      {STRATEGY_NAMES[key]}
                    </h3>

                    {report && (
                      <button
                        onClick={() =>
                          downloadText(
                            `${key}_DR_Report.txt`,
                            report
                          )
                        }
                        className="flex items-center gap-2 rounded-lg border border-slate-600 px-3 py-2 text-sm hover:bg-slate-800"
                      >
                        <Download className="h-4 w-4" />
                        Download
                      </button>
                    )}
                  </div>

                  {report ? (
                    <p className="whitespace-pre-wrap leading-7 text-slate-300">
                      {report}
                    </p>
                  ) : (
                    <p className="text-amber-300">
                      This strategy was not returned by the server.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <p className="text-xs leading-5 text-slate-500">
          Research prototype only. These reports are based on
          CNN prediction information, not direct clinical
          examination. They are not a substitute for professional
          medical diagnosis.
        </p>

      </div>
    </div>
  );
}
