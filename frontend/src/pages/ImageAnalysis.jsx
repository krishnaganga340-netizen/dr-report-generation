
import { useState } from "react";
import {
  Activity,
  Upload,
  Eye,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";

export default function ImageAnalysis() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleFile = (selected) => {
    if (!selected) return;

    if (!["image/png", "image/jpeg"].includes(selected.type)) {
      setError("Please select a PNG or JPG image.");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
    setError("");
  };

  const analyzeImage = async () => {
    if (!file) {
      setError("Please select a retinal image first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Prediction failed.");
      }

      setResult(data);
      // Save latest prediction for the AI Reports page
localStorage.setItem(
  "latestPrediction",
  JSON.stringify({
    grade: data.grade ?? data.predicted_grade,
    stage: data.stage ?? data.predicted_stage,
    confidence: data.confidence,
  })
);

      // Save successful prediction to History
      const now = new Date();

      const historyRecord = {
        id: `DR-${now.getTime()}`,
        grade: data.grade ?? data.predicted_grade ?? "—",
        stage: data.stage ?? data.predicted_stage ?? "Stage not provided",
        confidence: data.confidence ?? 0,
        report: data.report ?? "",
        strategy: "CNN Image Analysis",
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        imageName: file.name,
        created_at: now.toISOString(),
      };

      try {
        const existingHistory = JSON.parse(
          localStorage.getItem("reportHistory") || "[]"
        );

        localStorage.setItem(
          "reportHistory",
          JSON.stringify([historyRecord, ...existingHistory])
        );
      } catch (storageError) {
        console.error("Could not save report history:", storageError);
        setError(
          "Prediction completed, but the record could not be saved to History."
        );
      }
    } catch (err) {
      setError(
        err.message ||
          "Could not connect to the backend. Check that FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  const grade = result?.grade ?? result?.predicted_grade;
  const stage = result?.stage ?? result?.predicted_stage;
  const confidence = Number(result?.confidence ?? 0);

  return (
    <div className="space-y-7">
      {/* PAGE INTRODUCTION */}
      <div>
        <p className="text-sm font-medium text-teal-400">
          CNN-powered assessment
        </p>

        <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
          Image Analysis
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
          Upload a retinal fundus image to obtain a diabetic retinopathy
          classification using the trained EfficientNet-B0 CNN model.
        </p>
      </div>

      {/* ANALYSIS WORKSPACE */}
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        {/* IMAGE UPLOAD */}
        <section className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5 md:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/10 text-teal-300">
              <Upload size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-white">
                Upload Retinal Image
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Select an image from your device.
              </p>
            </div>
          </div>

          <label className="mt-6 flex min-h-[300px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-600 bg-[#0b1627] p-5 text-center transition hover:border-teal-400/70">
            {preview ? (
              <img
                src={preview}
                alt="Selected retinal fundus preview"
                className="max-h-[280px] max-w-full rounded-xl object-contain"
              />
            ) : (
              <>
                <div className="rounded-2xl bg-teal-400/10 p-5 text-teal-300">
                  <ImageIcon size={34} />
                </div>

                <p className="mt-4 font-semibold text-slate-200">
                  Click to upload an image
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Supported formats: PNG, JPG and JPEG
                </p>
              </>
            )}

            <input
              type="file"
              accept="image/png,image/jpeg,.jpg,.jpeg"
              className="hidden"
              onChange={(event) =>
                handleFile(event.target.files?.[0])
              }
            />
          </label>

          {file && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-900/70 p-3">
              <FileText size={17} className="shrink-0 text-teal-300" />
              <p className="truncate text-xs text-slate-300">
                Selected: {file.name}
              </p>
            </div>
          )}

          <button
            onClick={analyzeImage}
            disabled={loading || !file}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Activity size={18} />
            {loading ? "Analyzing Image..." : "Analyze Retinal Image"}
          </button>

          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}
        </section>

        {/* PREDICTION RESULTS */}
        <section className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5 md:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
              <Activity size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-white">
                Prediction Results
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                CNN classification output
              </p>
            </div>
          </div>

          {result ? (
            <div className="mt-6 space-y-5">
              <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-5">
                <div className="flex items-center gap-2 text-teal-300">
                  <CheckCircle2 size={17} />
                  <span className="text-xs font-semibold">
                    PREDICTION COMPLETED
                  </span>
                </div>

                <p className="mt-4 text-xs text-slate-400">
                  Predicted DR Grade
                </p>

                <p className="mt-2 text-4xl font-bold text-teal-300">
                  {grade ?? "—"}
                </p>

                <p className="mt-2 text-sm text-slate-200">
                  {stage || "Stage not provided"}
                </p>
              </div>

              <div className="rounded-xl bg-slate-900/70 p-4">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-slate-400">
                    Model Confidence
                  </span>

                  <span className="font-semibold text-white">
                    {Number.isFinite(confidence)
                      ? `${confidence.toFixed(2)}%`
                      : "—"}
                  </span>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full bg-teal-400 transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(
                          0,
                          Number.isFinite(confidence) ? confidence : 0
                        )
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-slate-900/70 p-4">
                <p className="text-xs text-slate-400">
                  Prediction Information
                </p>

                <p className="mt-2 text-sm text-slate-200">
                  Grade: {grade ?? "Not provided"}
                </p>

                <p className="mt-2 text-sm text-slate-200">
                  Stage: {stage || "Not provided"}
                </p>

                <p className="mt-2 text-sm text-slate-200">
                  Confidence: {Number.isFinite(confidence)
                    ? `${confidence.toFixed(2)}%`
                    : "Not provided"}
                </p>
              </div>

              {result.report && (
                <div className="rounded-xl bg-slate-900/70 p-4">
                  <div className="mb-2 flex items-center gap-2 text-teal-300">
                    <FileText size={16} />
                    <p className="text-xs font-semibold">
                      Generated Report
                    </p>
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-6 text-slate-200">
                    {result.report}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
              <div className="rounded-2xl bg-slate-800 p-5 text-slate-500">
                <Eye size={30} />
              </div>

              <p className="mt-4 font-semibold text-slate-300">
                No Prediction Yet
              </p>

              <p className="mt-2 max-w-[230px] text-xs leading-6 text-slate-500">
                Upload a retinal image and click Analyze Retinal Image to
                view the CNN classification results.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* CLASSIFICATION INFORMATION */}
      <section className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5">
        <h2 className="font-semibold text-white">
          Diabetic Retinopathy Classification
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          The CNN model classifies retinal images into five diabetic
          retinopathy grades.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Grade 0", "No DR"],
            ["Grade 1", "Mild"],
            ["Grade 2", "Moderate"],
            ["Grade 3", "Severe"],
            ["Grade 4", "Proliferative"],
          ].map(([gradeName, stageName]) => (
            <div
              key={gradeName}
              className="rounded-xl border border-slate-700 bg-[#0b1627] p-4 text-center"
            >
              <p className="text-lg font-bold text-teal-300">
                {gradeName}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {stageName}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4">
        <div className="flex items-center gap-2 text-amber-200">
          <AlertCircle size={18} />
          <p className="text-sm font-semibold">
            Research and Educational Disclaimer
          </p>
        </div>

        <p className="mt-2 text-xs leading-6 text-slate-400">
          This application is a research prototype. CNN predictions are
          not medical diagnoses and should not replace examination by a
          qualified eye-care professional.
        </p>
      </div>
    </div>
  );
}
