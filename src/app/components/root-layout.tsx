import { Outlet, NavLink, useLocation } from "react-router";
import {
  LayoutDashboard,
  ClipboardList,
  ShoppingCart,
  Receipt,
  Users,
  Bell,
  Menu,
  X,
  ArrowLeft,
  Home,
} from "lucide-react";
import { useState } from "react";
import { useHousehold } from "./household-context";
import { LogoText } from "./logo";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard", color: "text-indigo-600" },
  { to: "/dashboard/chores", icon: ClipboardList, label: "Chores", color: "text-violet-600" },
  { to: "/dashboard/grocery", icon: ShoppingCart, label: "Grocery", color: "text-emerald-600" },
  { to: "/dashboard/bills", icon: Receipt, label: "Bills", color: "text-amber-600" },
  { to: "/dashboard/members", icon: Users, label: "Members", color: "text-sky-600" },
];

const notifTypeConfig = {
  warning: { dot: "bg-amber-400", bg: "bg-amber-50", label: "Warning" },
  error: { dot: "bg-red-500", bg: "bg-red-50", label: "Alert" },
  success: { dot: "bg-emerald-500", bg: "bg-emerald-50", label: "Done" },
  info: { dot: "bg-blue-500", bg: "bg-blue-50", label: "Info" },
} as const;

export function RootLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const { notifications, markNotificationRead } = useHousehold();
  const location = useLocation();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const activeNav = navItems.find(
    (item) =>
      item.to === location.pathname ||
      (item.to !== "/dashboard" && location.pathname.startsWith(item.to))
  );
  const pageTitle = activeNav?.label || "Dashboard";

  return (
    <div className="flex h-full bg-[#f4f5f9]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 flex flex-col transition-transform duration-200 shadow-xl lg:shadow-none ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Sidebar header */}
        <div className="relative px-5 py-5 border-b border-gray-100 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-600 opacity-[0.06]" />
          <NavLink to="/" className="flex items-center gap-2">
            <LogoText />
          </NavLink>
          <p className="text-[11px] text-gray-400 mt-0.5">Household Management</p>
        </div>

        {/* Nav group label */}
        <div className="px-4 pt-4 pb-1">
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">Main Menu</p>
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
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`flex items-center justify-center w-7 h-7 rounded-lg transition-all ${
                      isActive
                        ? "bg-white/20"
                        : "bg-gray-100 group-hover:bg-gray-200"
                    }`}
                  >
                    <item.icon className={`w-4 h-4 ${isActive ? "text-white" : item.color}`} />
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="px-3 pb-2 border-t border-gray-100 pt-3 mt-2 space-y-0.5">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-colors"
          >
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-gray-100">
              <Home className="w-4 h-4 text-gray-500" />
            </span>
            Back to Home
          </NavLink>
        </div>

        {/* User profile */}
        <div className="px-4 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-[13px] font-semibold">
                M
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-gray-900 font-medium">Maria</p>
              <p className="text-[11px] text-gray-400 truncate">Family Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-4 lg:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-gray-50 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h2 className="text-[17px] font-semibold text-gray-900 leading-tight">{pageTitle}</h2>
              <p className="text-[11px] text-gray-400 hidden sm:block">
                {new Date("2026-03-09").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notification bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className={`relative p-2 rounded-xl transition-colors ${notifOpen ? "bg-indigo-50" : "hover:bg-gray-50"}`}
              >
                <Bell className={`w-5 h-5 ${notifOpen ? "text-indigo-600" : "text-gray-500"}`} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5 animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                  <div className="absolute right-0 top-12 w-[340px] bg-white rounded-2xl shadow-2xl shadow-gray-200/60 border border-gray-100 z-50 overflow-hidden">
                    <div className="px-4 py-3.5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                      <div>
                        <h3 className="text-[14px] font-semibold text-gray-900">Notifications</h3>
                        <p className="text-[11px] text-gray-400">{unreadCount} unread</p>
                      </div>
                      <button
                        onClick={() => setNotifOpen(false)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <X className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                    <div className="max-h-[360px] overflow-y-auto divide-y divide-gray-50">
                      {notifications.map((n) => {
                        const cfg = notifTypeConfig[n.type];
                        return (
                          <button
                            key={n.id}
                            className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors ${
                              !n.read ? "bg-indigo-50/20" : ""
                            }`}
                            onClick={() => markNotificationRead(n.id)}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`mt-0.5 w-6 h-6 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                                <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[12.5px] text-gray-700 leading-snug">{n.message}</p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className={`text-[10px] px-1.5 py-0.5 rounded ${cfg.bg} ${n.type === "error" ? "text-red-600" : n.type === "warning" ? "text-amber-600" : n.type === "success" ? "text-emerald-600" : "text-blue-600"}`}>
                                    {cfg.label}
                                  </span>
                                  {!n.read && (
                                    <span className="text-[10px] text-indigo-500">New</span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Header avatar */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-[13px] font-semibold ml-1">
              M
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
