import { NavLink } from "react-router";
import { useState, useEffect } from "react";
import {
  ClipboardList,
  ShoppingCart,
  Receipt,
  Users,
  Bell,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Star,
  Moon,
  Sun,
} from "lucide-react";
import { Logo, LogoText } from "./logo";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    icon: ClipboardList,
    title: "Chore Tracking",
    desc: "Assign and track daily, weekly, or monthly chores for each family member with automatic recurring schedules.",
    color: "bg-indigo-50 text-indigo-600",
    border: "border-indigo-100",
  },
  {
    icon: ShoppingCart,
    title: "Grocery Lists",
    desc: "Shared grocery lists the whole family can add to. See updates instantly and prevent duplicate purchases.",
    color: "bg-emerald-50 text-emerald-600",
    border: "border-emerald-100",
  },
  {
    icon: Receipt,
    title: "Bill Reminders",
    desc: "Never miss a payment. Get alerts for electricity, water, internet, and more before they're due.",
    color: "bg-amber-50 text-amber-600",
    border: "border-amber-100",
  },
  {
    icon: BarChart3,
    title: "Activity Dashboard",
    desc: "View progress charts, completion rates, and a daily summary of your household activity.",
    color: "bg-purple-50 text-purple-600",
    border: "border-purple-100",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    desc: "Timely notifications for overdue chores, upcoming bills, and important household updates.",
    color: "bg-red-50 text-red-600",
    border: "border-red-100",
  },
  {
    icon: Users,
    title: "Family Profiles",
    desc: "Each member has their own profile with stats, assigned tasks, and contribution tracking.",
    color: "bg-sky-50 text-sky-600",
    border: "border-sky-100",
  },
];

const steps = [
  { num: "01", title: "Create Your Household", desc: "Set up your home and invite family members to join in seconds.", icon: Users },
  { num: "02", title: "Assign Responsibilities", desc: "Add chores, grocery items, and bills with due dates and assignees.", icon: ClipboardList },
  { num: "03", title: "Stay Organized Together", desc: "Track progress live, get reminders, and celebrate completions.", icon: CheckCircle2 },
];

const stats = [
  { value: "4", label: "Family Members", icon: Users },
  { value: "8", label: "Active Chores", icon: ClipboardList },
  { value: "6", label: "Bills Tracked", icon: Receipt },
  { value: "100%", label: "Realtime Sync", icon: Zap },
];

export function Homepage() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <LogoText />
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[14px] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-[14px] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">How It Works</a>
            <a href="#cta" className="text-[14px] text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Get Started</a>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode
                ? <Sun className="w-5 h-5 text-gray-400" />
                : <Moon className="w-5 h-5 text-gray-500" />}
            </button>
            <NavLink
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-[14px] font-medium shadow-sm"
            >
              Open App
              <ArrowRight className="w-4 h-4" />
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gray-50 dark:bg-gray-950" />
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-indigo-100/40 blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-violet-100/40 blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-[12px] font-medium mb-6 border border-indigo-200/50">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                Live household management
              </div>
              <h1 className="text-[44px] lg:text-[56px] leading-[1.08] tracking-tight text-gray-900 dark:text-white mb-6 font-bold">
                Keep your home<br />
                <span className="text-indigo-600">
                  running smoothly
                </span>
              </h1>
              <p className="text-[17px] text-gray-500 dark:text-gray-400 leading-relaxed mb-9 max-w-lg">
                HomeSync helps your family coordinate chores, manage grocery lists,
                and stay on top of bills — all in one centralized dashboard everyone can access.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <NavLink
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all text-[15px] font-medium shadow-md hover:shadow-lg"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </NavLink>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-[15px] font-medium"
                >
                  See Features
                </a>
              </div>

              {/* Stars / Trust bar */}
              <div className="flex items-center gap-3 mt-8">
                <div className="flex items-center gap-0.5">
                  {[0,1,2,3,4].map((i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-[13px] text-gray-500 dark:text-gray-400">Loved by organized families everywhere</p>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100/80 dark:border-gray-800 ring-1 ring-inset ring-white/50">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758523671087-b256bbbca475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMG9yZ2FuaXppbmclMjBob21lJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzczMDQxOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Family organizing home"
                  className="w-full h-[380px] object-cover"
                />
              </div>
              {/* Floating notification card */}
              <div className="absolute -bottom-5 -left-5 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 p-3.5 hidden lg:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-gray-900 dark:text-white">Chore Completed ✓</p>
                  <p className="text-[11px] text-gray-400">Sofia — Vacuum Living Room</p>
                </div>
              </div>
              {/* Top-right alert card */}
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 p-3 hidden lg:flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <Bell className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold text-gray-900 dark:text-white">Bill Due Soon</p>
                  <p className="text-[11px] text-gray-400">Internet — 3 days left</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto mb-2">
                  <stat.icon className="w-5 h-5 text-indigo-600" />
                </div>
                <p className="text-[28px] font-bold text-gray-900 dark:text-white leading-none">{stat.value}</p>
                <p className="text-[12px] text-gray-400 dark:text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-28 dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-[11px] text-indigo-600 uppercase tracking-widest font-semibold bg-indigo-50 px-3 py-1 rounded-full mb-3 border border-indigo-100">Features</span>
            <h2 className="text-[32px] lg:text-[40px] tracking-tight font-bold text-gray-900 dark:text-white mb-4">
              Everything your household needs
            </h2>
            <p className="text-[16px] text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              From chore scheduling to bill tracking, HomeSync covers all aspects of home management in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`group bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 hover:border-${feature.border} hover:shadow-md transition-all cursor-default`}
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="text-[16px] font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-[14px] text-gray-500 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-[11px] text-indigo-600 uppercase tracking-widest font-semibold bg-indigo-50 px-3 py-1 rounded-full mb-3 border border-indigo-100">How It Works</span>
            <h2 className="text-[32px] lg:text-[40px] tracking-tight font-bold text-gray-900 dark:text-white mb-4">
              Get started in minutes
            </h2>
            <p className="text-[16px] text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Setting up HomeSync is simple. Follow these three steps and your household will be organized in no time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[calc(50%+52px)] w-[calc(100%-80px)] h-px border-t-2 border-dashed border-indigo-200 z-0" />
                )}
                <div className="relative z-10 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-7 text-center shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center mx-auto mb-5 shadow-lg">
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-[11px] text-indigo-400 font-mono font-bold tracking-widest uppercase">{step.num}</span>
                  <h3 className="text-[16px] font-semibold text-gray-900 dark:text-white mt-1 mb-2">{step.title}</h3>
                  <p className="text-[14px] text-gray-500 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-20 lg:py-24 dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1766431066919-9c11fbb6d3da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMG1pbmltYWwlMjBob3VzZWhvbGQlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzczMDQxOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Clean household workspace"
                className="w-full h-[340px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-xl p-3.5 border border-white/50 dark:border-gray-700 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[12px] font-semibold text-gray-900 dark:text-white">Weekly summary</p>
                    <p className="text-[11px] text-gray-400">75% of chores done · 2 bills upcoming</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">Live</span>
                </div>
              </div>
            </div>
            <div>
              <span className="inline-block text-[11px] text-indigo-600 uppercase tracking-widest font-semibold bg-indigo-50 px-3 py-1 rounded-full mb-4 border border-indigo-100">Why HomeSync</span>
              <h2 className="text-[32px] tracking-tight font-bold text-gray-900 dark:text-white mb-6">
                Built for real families
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: Shield,
                    title: "Family-Friendly Design",
                    desc: "Simple enough for kids, powerful enough for parents. Everyone can contribute equally.",
                    color: "bg-indigo-50 text-indigo-600",
                  },
                  {
                    icon: Zap,
                    title: "Real-Time Updates",
                    desc: "When someone marks a chore done or adds a grocery item, everyone sees it instantly.",
                    color: "bg-amber-50 text-amber-600",
                  },
                  {
                    icon: Bell,
                    title: "Never Forget Again",
                    desc: "Smart reminders ensure bills are paid on time and chores don't pile up.",
                    color: "bg-rose-50 text-rose-600",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-[15px] font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-[14px] text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-indigo-600 rounded-3xl p-12 text-center relative overflow-hidden shadow-xl">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-white blur-3xl" />
              <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-white blur-3xl" />
            </div>
            <div className="relative">
              <Logo size={56} className="mx-auto mb-6 opacity-90" />
              <h2 className="text-[32px] lg:text-[40px] tracking-tight font-bold text-white mb-4">
                Ready to organize your home?
              </h2>
              <p className="text-[16px] text-indigo-200 mb-9 max-w-lg mx-auto leading-relaxed">
                Join HomeSync and make household management a team effort. No more missed bills, forgotten chores, or duplicate groceries.
              </p>
              <NavLink
                to="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-700 rounded-xl hover:bg-indigo-50 transition-colors text-[16px] font-semibold shadow-lg"
              >
                Open Dashboard
                <ArrowRight className="w-5 h-5" />
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 py-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <LogoText />
            <div className="flex flex-wrap items-center gap-6">
              <a href="#features" className="text-[13px] text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-[13px] text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">How It Works</a>
              <NavLink to="/dashboard" className="text-[13px] text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white transition-colors">Dashboard</NavLink>
            </div>
            <p className="text-[12px] text-gray-400 dark:text-gray-500">
              © {new Date().getFullYear()} HomeSync — Household Management & Alert System
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
