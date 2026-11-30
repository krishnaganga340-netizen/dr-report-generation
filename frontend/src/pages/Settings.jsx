
import { useState } from "react";
import {
  Moon,
  Sun,
  Bell,
  BrainCircuit,
  Server,
  Save,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

export default function SettingsPage({ theme, onThemeChange }) {
  const [notifications, setNotifications] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("retinaAI_notifications")
      ) || {
        reports: true,
        analysis: true,
        updates: false,
      };
    } catch {
      return {
        reports: true,
        analysis: true,
        updates: false,
      };
    }
  });

  const [connection, setConnection] = useState("Not tested");
  const [checking, setChecking] = useState(false);
  const [saved, setSaved] = useState(false);

  const toggleNotification = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    localStorage.setItem(
      "retinaAI_notifications",
      JSON.stringify(notifications)
    );
    setSaved(true);
  };

  const testBackend = async () => {
    setChecking(true);
    setConnection("Checking...");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/openapi.json",
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Backend returned an error");
      }

      setConnection("Connected");
    } catch (error) {
      setConnection("Disconnected");
    } finally {
      clearTimeout(timeout);
      setChecking(false);
    }
  };

  const Switch = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 border-b border-slate-800 py-4 last:border-0">
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={onChange}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-teal-400" : "bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-teal-400">RetinaAI workspace</p>
        <h2 className="mt-2 text-3xl font-bold text-white">
          Settings
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Configure your diabetic retinopathy application.
        </p>
      </div>

      {/* APPEARANCE */}
      <section className="rounded-2xl border border-slate-800 bg-[#111c2e] p-6">
        <div className="flex items-center gap-3">
          <Sun className="text-teal-300" size={22} />
          <div>
            <h3 className="font-semibold text-white">Appearance</h3>
            <p className="text-xs text-slate-400">
              Change the dashboard theme.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <button
            onClick={() => onThemeChange("dark")}
            className={`flex items-center gap-3 rounded-xl border p-4 ${
              theme === "dark"
                ? "border-teal-400 bg-teal-400/10"
                : "border-slate-700"
            }`}
          >
            <Moon className="text-teal-300" />
            <span className="text-sm text-white">Dark Mode</span>
            {theme === "dark" && (
              <CheckCircle2 className="ml-auto text-teal-300" />
            )}
          </button>

          <button
            onClick={() => onThemeChange("light")}
            className={`flex items-center gap-3 rounded-xl border p-4 ${
              theme === "light"
                ? "border-teal-400 bg-teal-400/10"
                : "border-slate-700"
            }`}
          >
            <Sun className="text-teal-300" />
            <span className="text-sm text-white">Light Mode</span>
            {theme === "light" && (
              <CheckCircle2 className="ml-auto text-teal-300" />
            )}
          </button>
        </div>
      </section>

      {/* NOTIFICATIONS */}
      <section className="rounded-2xl border border-slate-800 bg-[#111c2e] p-6">
        <div className="flex items-center gap-3">
          <Bell className="text-teal-300" size={22} />
          <div>
            <h3 className="font-semibold text-white">Notification Preferences</h3>
            <p className="text-xs text-slate-400">
              Save your notification preferences.
            </p>
          </div>
        </div>

        <div className="mt-4">
          <Switch
            label="Report Generation"
            description="Preference for report-related notifications."
            checked={notifications.reports}
            onChange={() => toggleNotification("reports")}
          />

          <Switch
            label="Image Analysis"
            description="Preference for analysis-related notifications."
            checked={notifications.analysis}
            onChange={() => toggleNotification("analysis")}
          />

          <Switch
            label="Application Updates"
            description="Preference for application update notifications."
            checked={notifications.updates}
            onChange={() => toggleNotification("updates")}
          />
        </div>
      </section>

      {/* MODEL INFORMATION */}
      <section className="rounded-2xl border border-slate-800 bg-[#111c2e] p-6">
        <div className="flex items-center gap-3">
          <BrainCircuit className="text-teal-300" size={22} />
          <div>
            <h3 className="font-semibold text-white">AI Model Information</h3>
            <p className="text-xs text-slate-400">
              Current project model details.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#0b1627] p-4">
            <p className="text-xs text-slate-400">Classification Model</p>
            <p className="mt-2 font-semibold text-teal-300">
              EfficientNet-B0
            </p>
          </div>

          <div className="rounded-xl bg-[#0b1627] p-4">
            <p className="text-xs text-slate-400">DR Classes</p>
            <p className="mt-2 font-semibold text-white">
              5 Severity Grades
            </p>
          </div>

          <div className="rounded-xl bg-[#0b1627] p-4">
            <p className="text-xs text-slate-400">Model Checkpoint</p>
            <p className="mt-2 break-all font-semibold text-white">
              efficientnet_b0_dr.pth
            </p>
          </div>

          <div className="rounded-xl bg-[#0b1627] p-4">
            <p className="text-xs text-slate-400">Report Generation</p>
            <p className="mt-2 font-semibold text-teal-300">
              Gemini-powered
            </p>
          </div>
        </div>
      </section>

      {/* BACKEND CONNECTION */}
      <section className="rounded-2xl border border-slate-800 bg-[#111c2e] p-6">
        <div className="flex items-center gap-3">
          <Server className="text-teal-300" size={22} />
          <div>
            <h3 className="font-semibold text-white">Backend Connection</h3>
            <p className="text-xs text-slate-400">
              Check whether your FastAPI backend is reachable.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#0b1627] p-4">
          <div>
            <p className="text-xs text-slate-400">API Address</p>
            <p className="mt-1 text-sm text-white">
              http://127.0.0.1:8000
            </p>

            <p className={`mt-2 text-sm ${
              connection === "Connected"
                ? "text-teal-300"
                : connection === "Disconnected"
                ? "text-red-400"
                : "text-slate-400"
            }`}>
              Status: {connection}
            </p>
          </div>

          <button
            onClick={testBackend}
            disabled={checking}
            className="flex items-center gap-2 rounded-xl bg-teal-400 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-300 disabled:opacity-50"
          >
            <RefreshCw size={16} className={checking ? "animate-spin" : ""} />
            {checking ? "Checking..." : "Test Connection"}
          </button>
        </div>
      </section>

      {/* SAVE */}
      <div className="flex flex-wrap items-center justify-end gap-4 border-t border-slate-800 pt-5">
        {saved && (
          <span className="flex items-center gap-2 text-sm text-teal-300">
            <CheckCircle2 size={17} />
            Preferences saved
          </span>
        )}

        <button
          onClick={saveSettings}
          className="flex items-center gap-2 rounded-xl bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-300"
        >
          <Save size={17} />
          Save Settings
        </button>
      </div>
    </div>
  );
}
