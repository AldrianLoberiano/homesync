import { useHousehold } from "./household-context";
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  Info,
  XCircle,
  CheckCheck,
} from "lucide-react";

const typeConfig = {
  warning: {
    icon: AlertTriangle,
    iconColor: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    border: "border-amber-100 dark:border-amber-900/30",
    badge: "bg-amber-100 text-amber-700",
    label: "Warning",
  },
  error: {
    icon: XCircle,
    iconColor: "text-red-600",
    bg: "bg-red-50 dark:bg-red-900/20",
    border: "border-red-100 dark:border-red-900/30",
    badge: "bg-red-100 text-red-700",
    label: "Alert",
  },
  success: {
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    border: "border-emerald-100 dark:border-emerald-900/30",
    badge: "bg-emerald-100 text-emerald-700",
    label: "Done",
  },
  info: {
    icon: Info,
    iconColor: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-100 dark:border-blue-900/30",
    badge: "bg-blue-100 text-blue-700",
    label: "Info",
  },
} as const;

export function NotificationsPage() {
  const { notifications, markNotificationRead } = useHousehold();

  const unread = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    notifications.filter((n) => !n.read).forEach((n) => markNotificationRead(n.id));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[22px] font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-[13px] text-gray-400 dark:text-gray-500 mt-0.5">
            Stay updated with your household activity.
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={handleMarkAllRead}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[12px] font-medium transition-colors shadow-sm shadow-indigo-200 flex-shrink-0"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            Mark all as read
          </button>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {(["warning", "error", "success", "info"] as const).map((type) => {
          const cfg = typeConfig[type];
          const Icon = cfg.icon;
          const count = notifications.filter((n) => n.type === type).length;
          return (
            <div
              key={type}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 shadow-sm flex items-center gap-3"
            >
              <div className={`w-9 h-9 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-4 h-4 ${cfg.iconColor}`} />
              </div>
              <div>
                <p className="text-[18px] font-bold text-gray-900 dark:text-white">{count}</p>
                <p className="text-[11px] text-gray-400 uppercase tracking-wide">{cfg.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Notification list */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        {/* List header */}
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3 bg-gray-50/50 dark:bg-gray-800/30">
          <Bell className="w-4 h-4 text-gray-400" />
          <span className="text-[14px] font-semibold text-gray-900 dark:text-white">All Notifications</span>
          {unread > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-600 text-[11px] font-semibold">
              {unread} unread
            </span>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="py-20 text-center">
            <Bell className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-[14px] text-gray-400">No notifications yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {notifications.map((n) => {
              const cfg = typeConfig[n.type];
              const Icon = cfg.icon;
              return (
                <div
                  key={n.id}
                  className={`flex items-start gap-4 px-5 py-4 cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${
                    !n.read ? "bg-indigo-50/30 dark:bg-indigo-900/10" : ""
                  }`}
                  onClick={() => markNotificationRead(n.id)}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.bg}`}
                  >
                    <Icon className={`w-5 h-5 ${cfg.iconColor}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-[13.5px] leading-snug ${
                        n.read
                          ? "text-gray-500 dark:text-gray-400"
                          : "text-gray-800 dark:text-gray-100 font-medium"
                      }`}
                    >
                      {n.message}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${cfg.badge}`}>
                        {cfg.label}
                      </span>
                      <span className="text-[11px] text-gray-400 dark:text-gray-500">
                        {new Date(n.timestamp).toLocaleString("en-PH", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {!n.read && (
                        <span className="text-[10px] text-red-500 font-medium">● Unread</span>
                      )}
                      {n.read && (
                        <span className="text-[10px] text-gray-300 dark:text-gray-600 font-medium">✓ Read</span>
                      )}
                    </div>
                  </div>

                  {!n.read && (
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
