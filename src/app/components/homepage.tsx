import { NavLink } from "react-router";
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
} from "lucide-react";
import { Logo, LogoText } from "./logo";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const features = [
  {
    icon: ClipboardList,
    title: "Chore Tracking",
    desc: "Assign and track daily, weekly, or monthly chores for each family member with automatic recurring schedules.",
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    icon: ShoppingCart,
    title: "Grocery Lists",
    desc: "Shared grocery lists the whole family can add to. See updates instantly and prevent duplicate purchases.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Receipt,
    title: "Bill Reminders",
    desc: "Never miss a payment. Get alerts for electricity, water, internet, and more before they're due.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: BarChart3,
    title: "Activity Dashboard",
    desc: "View progress charts, completion rates, and a daily summary of your household activity.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    desc: "Timely notifications for overdue chores, upcoming bills, and important household updates.",
    color: "bg-red-50 text-red-600",
  },
  {
    icon: Users,
    title: "Family Profiles",
    desc: "Each member has their own profile with stats, assigned tasks, and contribution tracking.",
    color: "bg-sky-50 text-sky-600",
  },
];

const steps = [
  { num: "01", title: "Create Your Household", desc: "Set up your home and invite family members to join." },
  { num: "02", title: "Assign Responsibilities", desc: "Add chores, grocery items, and bills with due dates." },
  { num: "03", title: "Stay Organized", desc: "Track progress, get reminders, and keep your home running smoothly." },
];

export function Homepage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <LogoText />
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-[14px] text-gray-600 hover:text-gray-900 transition-colors">Features</a>
            <a href="#how-it-works" className="text-[14px] text-gray-600 hover:text-gray-900 transition-colors">How It Works</a>
            <a href="#cta" className="text-[14px] text-gray-600 hover:text-gray-900 transition-colors">Get Started</a>
          </div>
          <NavLink
            to="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-[14px]"
          >
            Open App
            <ArrowRight className="w-4 h-4" />
          </NavLink>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[#f8f9fc]" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-[12px] mb-6">
                <Zap className="w-3.5 h-3.5" />
                Household management made simple
              </div>
              <h1 className="text-[42px] lg:text-[52px] leading-[1.1] tracking-tight text-gray-900 mb-6">
                Keep your home <br />
                <span className="text-indigo-600">running smoothly</span>
              </h1>
              <p className="text-[17px] text-gray-500 leading-relaxed mb-8 max-w-lg">
                HomeSync helps your family coordinate chores, manage grocery lists, 
                and stay on top of bills — all in one centralized dashboard everyone can access.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <NavLink
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-[15px]"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </NavLink>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-[15px]"
                >
                  See Features
                </a>
              </div>

              {/* Mini stats */}
              <div className="flex items-center gap-8 mt-10 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-[24px] text-gray-900">4</p>
                  <p className="text-[12px] text-gray-500">Family Members</p>
                </div>
                <div>
                  <p className="text-[24px] text-gray-900">8</p>
                  <p className="text-[12px] text-gray-500">Active Chores</p>
                </div>
                <div>
                  <p className="text-[24px] text-gray-900">6</p>
                  <p className="text-[12px] text-gray-500">Bills Tracked</p>
                </div>
              </div>
            </div>

            {/* Hero image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-gray-200/60 border border-gray-100">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758523671087-b256bbbca475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMG9yZ2FuaXppbmclMjBob21lJTIwdG9nZXRoZXJ8ZW58MXx8fHwxNzczMDQxOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Family organizing home"
                  className="w-full h-[360px] object-cover"
                />
              </div>
              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg border border-gray-100 p-4 hidden lg:flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-[13px] text-gray-900">Chore Completed</p>
                  <p className="text-[11px] text-gray-500">Sofia finished: Vacuum Living Room</p>
                </div>
              </div>
              {/* Another floating card */}
              <div className="absolute -top-3 -right-3 bg-white rounded-xl shadow-lg border border-gray-100 p-3 hidden lg:flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Bell className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-[12px] text-gray-900">Bill Due Soon</p>
                  <p className="text-[10px] text-gray-500">Internet — 3 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[13px] text-indigo-600 mb-2 tracking-wide uppercase">Features</p>
            <h2 className="text-[32px] lg:text-[38px] tracking-tight text-gray-900 mb-4">
              Everything your household needs
            </h2>
            <p className="text-[16px] text-gray-500 max-w-2xl mx-auto">
              From chore scheduling to bill tracking, HomeSync covers all aspects of home management in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group bg-white rounded-xl border border-gray-100 p-6 hover:border-gray-200 hover:shadow-sm transition-all"
              >
                <div className={`w-11 h-11 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="text-[16px] text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-[14px] text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-[#f8f9fc]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[13px] text-indigo-600 mb-2 tracking-wide uppercase">How It Works</p>
            <h2 className="text-[32px] lg:text-[38px] tracking-tight text-gray-900 mb-4">
              Get started in minutes
            </h2>
            <p className="text-[16px] text-gray-500 max-w-2xl mx-auto">
              Setting up HomeSync is simple. Follow these three steps and your household will be organized in no time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px border-t-2 border-dashed border-gray-300" />
                )}
                <div className="bg-white rounded-xl border border-gray-100 p-8 text-center relative">
                  <div className="w-14 h-14 rounded-full bg-indigo-50 flex items-center justify-center mx-auto mb-5">
                    <span className="text-[18px] text-indigo-600">{step.num}</span>
                  </div>
                  <h3 className="text-[16px] text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-[14px] text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-lg shadow-gray-100/50">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1766431066919-9c11fbb6d3da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMG1pbmltYWwlMjBob3VzZWhvbGQlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzczMDQxOTU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Clean household workspace"
                className="w-full h-[320px] object-cover"
              />
            </div>
            <div>
              <p className="text-[13px] text-indigo-600 mb-2 tracking-wide uppercase">Why HomeSync</p>
              <h2 className="text-[32px] tracking-tight text-gray-900 mb-6">
                Built for real families
              </h2>
              <div className="space-y-5">
                {[
                  {
                    icon: Shield,
                    title: "Family-Friendly Design",
                    desc: "Simple enough for kids, powerful enough for parents. Everyone can contribute.",
                  },
                  {
                    icon: Zap,
                    title: "Real-Time Updates",
                    desc: "When someone marks a chore done or adds a grocery item, everyone sees it instantly.",
                  },
                  {
                    icon: Bell,
                    title: "Never Forget Again",
                    desc: "Smart reminders ensure bills are paid on time and chores don't pile up.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="text-[15px] text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-[14px] text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 lg:py-24 bg-[#f8f9fc]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Logo size={56} className="mx-auto mb-6" />
          <h2 className="text-[32px] lg:text-[38px] tracking-tight text-gray-900 mb-4">
            Ready to organize your home?
          </h2>
          <p className="text-[16px] text-gray-500 mb-8 max-w-lg mx-auto">
            Join HomeSync and make household management a team effort. No more missed bills, forgotten chores, or duplicate groceries.
          </p>
          <NavLink
            to="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-[16px]"
          >
            Open Dashboard
            <ArrowRight className="w-5 h-5" />
          </NavLink>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <LogoText />
          <p className="text-[13px] text-gray-400">
            HomeSync — A Household Management & Alert System
          </p>
        </div>
      </footer>
    </div>
  );
}
