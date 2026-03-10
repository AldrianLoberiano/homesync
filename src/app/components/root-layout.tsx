import { Outlet, NavLink } from "react-router";
import {
  LayoutDashboard,
  ClipboardList,
  ShoppingCart,
  Receipt,
  Users,
  Bell,
  Menu,
  X,
  Home,
  Moon,
  Sun,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Info,
  XCircle,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useHousehold } from "./household-context";
import { LogoText } from "./logo";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/dashboard/chores", icon: ClipboardList, label: "Chores" },
  { to: "/dashboard/grocery", icon: ShoppingCart, label: "Grocery" },
  { to: "/dashboard/bills", icon: Receipt, label: "Bills" },
  { to: "/dashboard/members", icon: Users, label: "Members" },
];

const notifTypeConfig = {
  warning: { dot: "bg-amber-400",   bg: "bg-amber-50 dark:bg-amber-900/20",   icon: AlertTriangle,  iconColor: "text-amber-600",  badge: "bg-amber-100 text-amber-700",   label: "Warning" },
  error:   { dot: "bg-red-500",     bg: "bg-red-50 dark:bg-red-900/20",       icon: XCircle,        iconColor: "text-red-600",    badge: "bg-red-100 text-red-700",       label: "Alert" },
  success: { dot: "bg-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-900/20",icon: CheckCircle2,   iconColor: "text-emerald-600",badge: "bg-emerald-100 text-emerald-700",label: "Done" },
  info:    { dot: "bg-blue-500",    bg: "bg-blue-50 dark:bg-blue-900/20",      icon: Info,           iconColor: "text-blue-600",   badge: "bg-blue-100 text-blue-700",     label: "Info" },
} as const;

export function RootLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");
  const [selectedNotif, setSelectedNotif] = useState<typeof notifications[number] | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);
  const { notifications, markNotificationRead } = useHousehold();

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex h-screen bg-[#f4f5f9] dark:bg-gray-950 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Sidebar header */}
        <div className="relative px-5 py-5 border-b border-gray-100 dark:border-gray-800 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-600 opacity-[0.06]" />
          <NavLink to="/" className="flex items-center gap-2">
            <LogoText />
          </NavLink>
        </div>

        {/* Nav group label */}
        <div className="px-4 pt-4 pb-1">
          <p className="text-[10px] text-gray-400 dark:text-gray-600 uppercase tracking-widest">Main Menu</p>
        </div>

        <nav className="flex-1 px-3 py-1 space-y-0.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/dashboard"}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-[13.5px] relative ${
                  isActive
                    ? "bg-red-600 text-white shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>  
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
                  )}
                  <span
                    className={`flex items-center justify-center w-7 h-7 rounded-lg transition-all ${
                      isActive
                        ? "bg-white/20"
                        : "bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700"
                    }`}
                  >
                    <item.icon className={`w-4 h-4 ${isActive ? "text-white" : "text-gray-500 dark:text-gray-400"}`} />
                  </span>
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 px-4 lg:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Home button */}
            <NavLink
              to="/"
              className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              title="Home"
            >
              <Home className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </NavLink>

            {/* Dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode
                ? <Sun className="w-5 h-5 text-gray-400" />
                : <Moon className="w-5 h-5 text-gray-500" />}
            </button>

            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="relative p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5 animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 top-12 w-[340px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl shadow-gray-200/60 dark:shadow-gray-950/60 border border-gray-100 dark:border-gray-800 z-50 overflow-hidden">
                    <div className="px-4 py-3.5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-800/50">
                      <div>
                        <h3 className="text-[14px] font-semibold text-gray-900 dark:text-white">Notifications</h3>
                        <p className="text-[11px] text-gray-400 dark:text-gray-500">{unreadCount} unread</p>
                      </div>
                      <button
                        onClick={() => setNotifOpen(false)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                      </button>
                    </div>
                    <div className="max-h-[360px] overflow-y-auto divide-y divide-gray-50 dark:divide-gray-800">
                      {notifications.map((n) => {
                        const cfg = notifTypeConfig[n.type];
                        return (
                          <button
                            key={n.id}
                            className={`w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                              !n.read ? "bg-red-50/20 dark:bg-red-900/10" : ""
                            }`}
                            onClick={() => {
                              setSelectedNotif(n);
                              markNotificationRead(n.id);
                              setNotifOpen(false);
                            }}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`mt-0.5 w-6 h-6 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                                <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[12.5px] text-gray-700 dark:text-gray-300 leading-snug">{n.message}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${cfg.bg} ${n.type === "error" ? "text-red-600" : n.type === "warning" ? "text-amber-600" : n.type === "success" ? "text-emerald-600" : "text-blue-600"}`}>
                                    {cfg.label}
                                  </span>
                                  {!n.read && (
                                    <span className="text-[10px] text-red-500">New</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
                      <NavLink
                        to="/dashboard/notifications"
                        onClick={() => setNotifOpen(false)}
                        className="flex items-center justify-center gap-1.5 text-[12px] text-indigo-600 font-medium hover:underline"
                      >
                        View all notifications <ArrowRight className="w-3 h-3" />
                      </NavLink>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Header user */}
            <div className="flex items-center gap-2.5 pl-2 ml-1 border-l border-gray-100 dark:border-gray-800">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center text-white text-[13px] font-semibold">
                  M
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-white dark:border-gray-900 rounded-full" />
              </div>
              <div className="hidden sm:block">
                <p className="text-[13px] font-semibold text-gray-900 dark:text-white leading-tight">Maria</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500">Family Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>

      {/* Notification detail modal */}
      {selectedNotif && (() => {
        const cfg = notifTypeConfig[selectedNotif.type];
        const Icon = cfg.icon;
        return (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedNotif(null)} />
            <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 w-full max-w-md p-6 space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${cfg.iconColor}`} />
                  </div>
                  <div>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${cfg.badge}`}>{cfg.label}</span>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {new Date(selectedNotif.timestamp).toLocaleString("en-PH", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedNotif(null)}
                  className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-400 transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Message */}
              <div className={`rounded-xl p-4 ${cfg.bg}`}>
                <p className="text-[14px] text-gray-800 dark:text-gray-100 leading-relaxed">{selectedNotif.message}</p>
              </div>

              {/* Footer */}
              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedNotif(null)}
                  className="px-5 py-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-[13px] font-medium hover:opacity-90 transition-opacity"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
