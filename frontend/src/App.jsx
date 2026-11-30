
import { useState } from "react";
import { motion } from "framer-motion";

import Overview from "./pages/Overview";
import ImageAnalysis from "./pages/ImageAnalysis";
import ResearchAnalyticsPage from "./pages/ResearchAnalytics";
import HistoryPage from "./pages/History";
import ReportAI from "./pages/ReportAI";
import SettingsPage from "./pages/Settings";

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
  Search,
  Settings,
  ShieldCheck,
  Eye,
  X,
  Sun,
  ChevronDown,
  UserCircle,
  Pencil,
  Mail,
  LogOut,
  Save,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Image Analysis", icon: ImageIcon },
  { name: "AI Reports", icon: FileText },
  { name: "Research Analytics", icon: ChartNoAxesCombined },
  { name: "History", icon: History },
  { name: "Settings", icon: Settings },
];

// Searchable workspace pages
const searchItems = [
  {
    name: "Overview",
    description: "Dashboard and project summary",
    keywords: "home dashboard summary experiment",
  },
  {
    name: "Image Analysis",
    description: "Upload and analyze retinal images",
    keywords: "image retina upload prediction grading CNN",
  },
  {
    name: "AI Reports",
    description: "Generate clinical reports",
    keywords: "report clinical AI generation prompt",
  },
  {
    name: "Research Analytics",
    description: "Explore research findings and performance",
    keywords: "analytics research data evaluation statistics",
  },
  {
    name: "History",
    description: "Review previous analyses and reports",
    keywords: "history previous records results",
  },
  {
    name: "Settings",
    description: "Manage application preferences",
    keywords: "settings theme appearance notifications backend",
  },
];

function PlaceholderPage({ title, description, icon: Icon }) {
  return (
    <div>
      <p className="text-sm text-teal-400">RetinaAI workspace</p>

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

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("retinaAI_theme") || "dark";
  });

  // PROFILE INFORMATION
  const [profile, setProfile] = useState(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("retinaAI_profile")) || {
          name: "Researcher",
          email: "",
        }
      );
    } catch {
      return { name: "Researcher", email: "" };
    }
  });

  const [profileOpen, setProfileOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [draftProfile, setDraftProfile] = useState(profile);

  // SEARCH STATE
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  // THEME FUNCTIONS
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("retinaAI_theme", newTheme);
  };

  const toggleTheme = () => {
    handleThemeChange(theme === "dark" ? "light" : "dark");
  };

  // PROFILE FUNCTIONS
  const openEditProfile = () => {
    setDraftProfile({ ...profile });
    setProfileOpen(false);
    setEditProfileOpen(true);
  };

  const saveProfile = (e) => {
    e.preventDefault();

    const updatedProfile = {
      name: draftProfile.name.trim() || "Researcher",
      email: draftProfile.email.trim(),
    };

    setProfile(updatedProfile);

    localStorage.setItem(
      "retinaAI_profile",
      JSON.stringify(updatedProfile)
    );

    setEditProfileOpen(false);
  };

  // SEARCH FUNCTIONS
  const filteredSearchItems = searchItems.filter((item) => {
    const searchableText = [
      item.name,
      item.description,
      item.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchQuery.trim().toLowerCase());
  });

  const handleSearchSelect = (pageName) => {
    setActive(pageName);
    setSearchQuery("");
    setSearchOpen(false);
    setSidebarOpen(false);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter" && filteredSearchItems.length > 0) {
      handleSearchSelect(filteredSearchItems[0].name);
    }

    if (e.key === "Escape") {
      setSearchOpen(false);
    }
  };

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

  // PAGE RENDERING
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

    if (active === "Settings") {
      return (
        <SettingsPage
          theme={theme}
          onThemeChange={handleThemeChange}
        />
      );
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
    <div
      className={`min-h-screen ${
        theme === "light"
          ? "retina-light"
          : "bg-[#0b1120] text-slate-100"
      }`}
    >
      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r transition-transform duration-300 ${
          theme === "light"
            ? "border-slate-200 bg-white"
            : "border-slate-800 bg-[#0d1728]"
        } ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* LOGO */}
        <div
          className={`flex h-[78px] items-center gap-3 border-b px-6 ${
            theme === "light"
              ? "border-slate-200"
              : "border-slate-800"
          }`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400 text-slate-950">
            <Eye size={23} />
          </div>

          <div>
            <h1
              className={`text-lg font-bold tracking-wide ${
                theme === "light"
                  ? "text-slate-900"
                  : "text-white"
              }`}
            >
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

        {/* NAVIGATION */}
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
                    ? "bg-teal-400/10 font-semibold text-teal-500"
                    : theme === "light"
                      ? "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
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

        {/* SIDEBAR FOOTER */}
        <div className="mt-auto p-4">
          <div
            className={`rounded-2xl border p-4 ${
              theme === "light"
                ? "border-teal-200 bg-teal-50"
                : "border-teal-500/15 bg-teal-500/5"
            }`}
          >
            <div className="flex items-center gap-2 text-teal-500">
              <ShieldCheck size={17} />
              <span className="text-xs font-semibold">
                Research Prototype
              </span>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-500">
              AI-assisted diabetic retinopathy grading and report generation.
            </p>
          </div>

          {/* CLICKABLE PROFILE */}
          <div
            className={`relative mt-4 border-t px-1 pt-4 ${
              theme === "light"
                ? "border-slate-200"
                : "border-slate-800"
            }`}
          >
            {profileOpen && (
              <div
                className={`absolute bottom-[76px] left-0 z-50 w-full rounded-2xl border p-3 shadow-2xl ${
                  theme === "light"
                    ? "border-slate-200 bg-white"
                    : "border-slate-700 bg-[#172438]"
                }`}
              >
                <div className="flex items-center gap-3 border-b border-slate-700/30 px-2 pb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-400/10 text-teal-500">
                    <UserCircle size={23} />
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`truncate text-sm font-semibold ${
                        theme === "light"
                          ? "text-slate-900"
                          : "text-white"
                      }`}
                    >
                      {profile.name}
                    </p>

                    <p className="truncate text-xs text-slate-500">
                      {profile.email || "Email not added"}
                    </p>
                  </div>
                </div>

                <div className="px-2 py-3">
                  <p className="text-xs text-slate-500">
                    Account type
                  </p>

                  <p
                    className={`mt-1 text-sm font-medium ${
                      theme === "light"
                        ? "text-slate-800"
                        : "text-slate-200"
                    }`}
                  >
                    Researcher
                  </p>
                </div>

                <button
                  onClick={openEditProfile}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                    theme === "light"
                      ? "text-slate-700 hover:bg-slate-100"
                      : "text-slate-300 hover:bg-slate-700/60"
                  }`}
                >
                  <Pencil size={16} />
                  Edit profile
                </button>

                <div className="mt-2 border-t border-slate-700/30 pt-2">
                  <button
                    type="button"
                    disabled
                    title="Available after backend authentication is connected"
                    className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-500 opacity-60"
                  >
                    <LogOut size={16} />
                    Logout (not connected)
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-expanded={profileOpen}
              className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition ${
                theme === "light"
                  ? "hover:bg-slate-100"
                  : "hover:bg-slate-800/70"
              }`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-700 text-sm font-bold text-teal-300">
                {profile.name.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-sm font-medium ${
                    theme === "light"
                      ? "text-slate-800"
                      : "text-slate-200"
                  }`}
                >
                  {profile.name}
                </p>

                <p className="text-xs text-slate-500">
                  Researcher
                </p>
              </div>

              <ChevronDown
                size={17}
                className={`text-slate-500 transition-transform ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:pl-[260px]">

        {/* HEADER */}
        <header
          className={`sticky top-0 z-20 flex h-[78px] items-center justify-between border-b px-5 backdrop-blur-xl md:px-8 ${
            theme === "light"
              ? "border-slate-200 bg-white/90"
              : "border-slate-800 bg-[#0b1120]/90"
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className={`lg:hidden ${
                theme === "light"
                  ? "text-slate-700"
                  : "text-slate-300"
              }`}
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-xs text-slate-500">
                RetinaAI / Workspace
              </p>

              <p
                className={`mt-1 text-sm font-semibold ${
                  theme === "light"
                    ? "text-slate-900"
                    : "text-white"
                }`}
              >
                {active}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">

            {/* FUNCTIONAL SEARCH BAR */}
            <div className="relative hidden sm:block">
              <div
                className={`flex w-64 items-center gap-2 rounded-xl border px-3 py-2 ${
                  theme === "light"
                    ? "border-slate-200 bg-slate-50"
                    : "border-slate-800 bg-[#111c2e]"
                }`}
              >
                <Search
                  size={16}
                  className="shrink-0 text-slate-500"
                />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search workspace..."
                  aria-label="Search workspace pages"
                  className={`w-full bg-transparent text-xs outline-none ${
                    theme === "light"
                      ? "text-slate-900 placeholder:text-slate-400"
                      : "text-white placeholder:text-slate-500"
                  }`}
                />

                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(true);
                    }}
                    className="shrink-0 text-slate-500 hover:text-teal-400"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* SEARCH RESULTS DROPDOWN */}
              {searchOpen && searchQuery.trim() && (
                <>
                  <button
                    type="button"
                    aria-label="Close search results"
                    onClick={() => setSearchOpen(false)}
                    className="fixed inset-0 z-30 cursor-default"
                  />

                  <div
                    className={`absolute right-0 top-12 z-40 w-80 overflow-hidden rounded-xl border shadow-2xl ${
                      theme === "light"
                        ? "border-slate-200 bg-white"
                        : "border-slate-700 bg-[#111c2e]"
                    }`}
                  >
                    <p className="px-4 py-3 text-[10px] font-semibold tracking-widest text-slate-500">
                      SEARCH RESULTS
                    </p>

                    {filteredSearchItems.length > 0 ? (
                      filteredSearchItems.map((item) => {
                        const Icon =
                          navigation.find(
                            (nav) => nav.name === item.name
                          )?.icon || Search;

                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() =>
                              handleSearchSelect(item.name)
                            }
                            className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                              theme === "light"
                                ? "hover:bg-slate-100"
                                : "hover:bg-slate-800"
                            }`}
                          >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-400/10 text-teal-500">
                              <Icon size={17} />
                            </div>

                            <div className="min-w-0">
                              <p
                                className={`text-sm font-medium ${
                                  theme === "light"
                                    ? "text-slate-800"
                                    : "text-slate-200"
                                }`}
                              >
                                {item.name}
                              </p>

                              <p className="mt-0.5 text-xs text-slate-500">
                                {item.description}
                              </p>
                            </div>
                          </button>
                        );
                      })
                    ) : (
                      <p className="px-4 pb-4 text-sm text-slate-500">
                        No matching pages found.
                      </p>
                    )}

                    <div
                      className={`border-t px-4 py-2 text-[10px] text-slate-500 ${
                        theme === "light"
                          ? "border-slate-200"
                          : "border-slate-800"
                      }`}
                    >
                      Press Enter to open the first result · Esc to close
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* THEME TOGGLE */}
            <button
              type="button"
              title="Toggle appearance"
              aria-label="Toggle light and dark theme"
              onClick={toggleTheme}
              className={`rounded-xl border p-2.5 transition ${
                theme === "light"
                  ? "border-slate-200 text-slate-600 hover:text-teal-600"
                  : "border-slate-800 text-slate-400 hover:text-teal-400"
              }`}
            >
              {theme === "dark" ? (
                <Sun size={17} />
              ) : (
                <Moon size={17} />
              )}
            </button>

            {/* PROFILE AVATAR */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-teal-400/30 bg-teal-400/10 text-sm font-bold text-teal-500">
              {profile.name.charAt(0).toUpperCase()}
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
        <footer
          className={`border-t px-6 py-5 text-center text-xs ${
            theme === "light"
              ? "border-slate-200 text-slate-500"
              : "border-slate-800 text-slate-600"
          }`}
        >
          RetinaAI · Diabetic Retinopathy Report Generation · Research Prototype
        </footer>
      </main>

      {/* EDIT PROFILE MODAL */}
      {editProfileOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div
            className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
              theme === "light"
                ? "border-slate-200 bg-white"
                : "border-slate-700 bg-[#111c2e]"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2
                  className={`text-xl font-bold ${
                    theme === "light"
                      ? "text-slate-900"
                      : "text-white"
                  }`}
                >
                  Edit Profile
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Update your workspace details
                </p>
              </div>

              <button
                onClick={() => setEditProfileOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-500/10"
                aria-label="Close edit profile"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveProfile} className="mt-6 space-y-5">
              <div>
                <label
                  className={`mb-2 block text-sm font-medium ${
                    theme === "light"
                      ? "text-slate-700"
                      : "text-slate-300"
                  }`}
                >
                  Full name
                </label>

                <div
                  className={`flex items-center gap-3 rounded-xl border px-3 ${
                    theme === "light"
                      ? "border-slate-200 bg-slate-50"
                      : "border-slate-700 bg-[#0b1627]"
                  }`}
                >
                  <UserCircle size={18} className="text-slate-500" />

                  <input
                    type="text"
                    value={draftProfile.name}
                    onChange={(e) =>
                      setDraftProfile({
                        ...draftProfile,
                        name: e.target.value,
                      })
                    }
                    placeholder="Enter your name"
                    className={`w-full bg-transparent py-3 text-sm outline-none ${
                      theme === "light"
                        ? "text-slate-900"
                        : "text-white"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label
                  className={`mb-2 block text-sm font-medium ${
                    theme === "light"
                      ? "text-slate-700"
                      : "text-slate-300"
                  }`}
                >
                  Email address
                </label>

                <div
                  className={`flex items-center gap-3 rounded-xl border px-3 ${
                    theme === "light"
                      ? "border-slate-200 bg-slate-50"
                      : "border-slate-700 bg-[#0b1627]"
                  }`}
                >
                  <Mail size={18} className="text-slate-500" />

                  <input
                    type="email"
                    value={draftProfile.email}
                    onChange={(e) =>
                      setDraftProfile({
                        ...draftProfile,
                        email: e.target.value,
                      })
                    }
                    placeholder="Enter your email"
                    className={`w-full bg-transparent py-3 text-sm outline-none ${
                      theme === "light"
                        ? "text-slate-900"
                        : "text-white"
                    }`}
                  />
                </div>
              </div>

              <div
                className={`rounded-xl p-3 ${
                  theme === "light"
                    ? "bg-slate-100"
                    : "bg-slate-800/50"
                }`}
              >
                <p className="text-xs text-slate-500">
                  Account type
                </p>

                <p
                  className={`mt-1 text-sm font-medium ${
                    theme === "light"
                      ? "text-slate-800"
                      : "text-slate-200"
                  }`}
                >
                  Researcher
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditProfileOpen(false)}
                  className={`flex-1 rounded-xl border py-3 text-sm font-medium ${
                    theme === "light"
                      ? "border-slate-200 text-slate-600 hover:bg-slate-100"
                      : "border-slate-700 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-400 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300"
                >
                  <Save size={16} />
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
