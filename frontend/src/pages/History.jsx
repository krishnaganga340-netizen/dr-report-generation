import { useMemo, useState } from "react";
import {
  History as HistoryIcon,
  Search,
  FileText,
  CalendarDays,
  Clock3,
  Filter,
  Trash2,
  Eye,
  ClipboardList,
} from "lucide-react";

export default function History() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [reports, setReports] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("reportHistory") || "[]");
    } catch {
      return [];
    }
  });

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const grade = String(report.grade ?? report.predicted_grade ?? "");
      const strategy = String(report.strategy ?? report.prompt_strategy ?? "");
      const query = search.toLowerCase();

      const matchesSearch =
        grade.toLowerCase().includes(query) ||
        strategy.toLowerCase().includes(query) ||
        String(report.id ?? "").toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" ||
        (filter === "With report" && Boolean(report.report || report.generated_report)) ||
        (filter === "Without report" && !report.report && !report.generated_report);

      return matchesSearch && matchesFilter;
    });
  }, [reports, search, filter]);

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear your report history?")) {
      localStorage.removeItem("reportHistory");
      setReports([]);
    }
  };

  return (
    <main className="min-h-screen space-y-8 bg-[#070d19] p-4 text-slate-100 md:p-8 lg:p-10">
      <header className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-[#163650] via-[#102033] to-[#101827] p-7 shadow-xl md:p-10">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-3 text-cyan-300">
            <HistoryIcon size={22} />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">
              Report management
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Report History
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            View and manage previously generated diabetic retinopathy reports
            and their associated classification details.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3">
              <p className="text-xs text-slate-400">Stored reports</p>
              <p className="mt-1 text-2xl font-bold text-cyan-200">
                {reports.length}
              </p>
            </div>

            <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3">
              <p className="text-xs text-slate-400">Search results</p>
              <p className="mt-1 text-2xl font-bold text-cyan-200">
                {filteredReports.length}
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="rounded-3xl border border-cyan-300/15 bg-slate-900/80 p-5 shadow-xl md:p-6">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              size={18}
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by grade, strategy or report ID..."
              className="w-full rounded-xl border border-slate-700 bg-[#0b1422] py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-cyan-300" />
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded-xl border border-slate-700 bg-[#0b1422] px-4 py-3 text-sm text-slate-200 outline-none focus:border-cyan-400"
            >
              <option>All</option>
              <option>With report</option>
              <option>Without report</option>
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-slate-900/95 to-cyan-950/20 p-5 shadow-xl md:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">
              Previous reports
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Your saved report records will appear here.
            </p>
          </div>

          {reports.length > 0 && (
            <button
              onClick={clearHistory}
              className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2 text-sm text-red-300 transition hover:bg-red-400/20"
            >
              <Trash2 size={16} />
              Clear history
            </button>
          )}
        </div>

        {filteredReports.length === 0 ? (
          <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-[#0b1422]/70 px-5 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10">
              <ClipboardList size={30} className="text-cyan-300" />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-white">
              {reports.length === 0
                ? "No report history yet"
                : "No matching reports found"}
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
              {reports.length === 0
                ? "Once report generation is connected to History, your saved predictions and generated reports will appear here."
                : "Try changing your search text or selecting a different filter."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredReports.map((report, index) => (
              <article
                key={report.id ?? index}
                className="rounded-2xl border border-slate-700 bg-[#0b1422] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <FileText size={21} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        Report {report.id ?? `#${index + 1}`}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {report.strategy ?? report.prompt_strategy ?? "Strategy not recorded"}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-200">
                    Grade {report.grade ?? report.predicted_grade ?? "—"}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={14} />
                    {report.date ?? report.created_at ?? "Date unavailable"}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock3 size={14} />
                    {report.time ?? ""}
                  </span>
                </div>

                {(report.report || report.generated_report) && (
                  <details className="mt-4 border-t border-slate-800 pt-4">
                    <summary className="flex cursor-pointer items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200">
                      <Eye size={16} />
                      View generated report
                    </summary>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-300">
                      {report.report ?? report.generated_report}
                    </p>
                  </details>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <footer className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4">
        <p className="text-xs leading-6 text-slate-400">
          History is currently designed to read saved records from browser
          storage. It will display reports only after the report-generation
          workflow is connected to save them.
        </p>
      </footer>
    </main>
  );
}