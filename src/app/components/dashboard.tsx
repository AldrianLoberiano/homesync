import {
  ClipboardList,
  ShoppingCart,
  Receipt,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Clock,
} from "lucide-react";
import { useHousehold } from "./household-context";
import { NavLink } from "react-router";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#ec4899"];

const scheduleLabels: Record<string, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
};

export function Dashboard() {
  const { chores, groceryItems, bills, members, notifications } = useHousehold();

  const completedChores = chores.filter((c) => c.completed).length;
  const pendingChores = chores.filter((c) => !c.completed).length;
  const unpaidBills = bills.filter((b) => !b.paid);
  const totalBillsDue = unpaidBills.reduce((s, b) => s + b.amount, 0);
  const groceryToBuy = groceryItems.filter((i) => !i.purchased).length;
  const completionRate = chores.length ? Math.round((completedChores / chores.length) * 100) : 0;

  const choresByMember = members.map((m) => ({
    name: m.name,
    completed: chores.filter((c) => c.assignedTo === m.id && c.completed).length,
    pending: chores.filter((c) => c.assignedTo === m.id && !c.completed).length,
  }));

  const billsByCategory = Object.entries(
    bills.reduce<Record<string, number>>((acc, b) => {
      acc[b.category] = (acc[b.category] || 0) + b.amount;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const upcomingBills = unpaidBills
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 3);

  const recentNotifs = notifications.filter((n) => !n.read).slice(0, 4);

  const hour = new Date("2026-03-09T10:00:00").getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-gradient-to-r dark:from-slate-700 dark:to-slate-800 border border-gray-100 dark:border-transparent p-6 shadow-sm dark:shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="absolute inset-0 opacity-10 dark:block hidden" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-slate-400 dark:text-slate-300" />
            <span className="text-[12px] text-slate-400 dark:text-slate-300 uppercase tracking-wide">March 9, 2026</span>
          </div>
          <h2 className="text-[22px] font-semibold text-gray-900 dark:text-white">{greeting}, Maria! 👋</h2>
          <p className="text-slate-500 dark:text-slate-200 text-[13px] mt-1">
            {pendingChores > 0
              ? `You have ${pendingChores} pending chore${pendingChores > 1 ? "s" : ""} and ${unpaidBills.length} unpaid bill${unpaidBills.length !== 1 ? "s" : ""} today.`
              : "All caught up! Great work keeping the household running."}
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3 flex-shrink-0">
          <div className="relative w-16 h-16">
            <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#e2e8f0" className="dark:stroke-white/20" strokeWidth="6" />
              <circle
                cx="32" cy="32" r="26" fill="none"
                stroke="#334155" className="dark:stroke-white"
                strokeWidth="6"
                strokeDasharray={`${2 * Math.PI * 26}`}
                strokeDashoffset={`${2 * Math.PI * 26 * (1 - completionRate / 100)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[13px] font-bold text-gray-900 dark:text-white">{completionRate}%</span>
            </div>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 dark:text-slate-300">Completion</p>
            <p className="text-[13px] text-gray-700 dark:text-white font-medium">Rate</p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          icon={ClipboardList}
          gradient="from-indigo-500 to-indigo-600"
          iconBg="bg-indigo-100"
          iconColor="text-indigo-600"
          label="Chores Today"
          value={`${completedChores}/${chores.length}`}
          sub={`${pendingChores} pending`}
          subColor="text-amber-600"
          progress={completionRate}
          progressColor="bg-indigo-500"
        />
        <SummaryCard
          icon={ShoppingCart}
          gradient="from-emerald-500 to-teal-600"
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
          label="Grocery Items"
          value={String(groceryToBuy)}
          sub="items to buy"
          subColor="text-emerald-600"
          progress={groceryItems.length ? Math.round(((groceryItems.length - groceryToBuy) / groceryItems.length) * 100) : 0}
          progressColor="bg-emerald-500"
        />
        <SummaryCard
          icon={Receipt}
          gradient="from-amber-500 to-orange-500"
          iconBg="bg-amber-100"
          iconColor="text-amber-600"
          label="Bills Due"
          value={`₱${totalBillsDue.toLocaleString("en-PH", { minimumFractionDigits: 0 })}`}
          sub={`${unpaidBills.length} unpaid`}
          subColor="text-red-500"
          progress={bills.length ? Math.round((bills.filter((b) => b.paid).length / bills.length) * 100) : 0}
          progressColor="bg-amber-500"
        />
        <SummaryCard
          icon={TrendingUp}
          gradient="from-purple-500 to-violet-600"
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
          label="Completion Rate"
          value={`${completionRate}%`}
          sub="this week"
          subColor="text-muted-foreground"
          progress={completionRate}
          progressColor="bg-purple-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chores by member chart */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">Chores by Member</h3>
              <p className="text-[12px] text-gray-400 mt-0.5">Completed vs pending tasks</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-gray-500">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" />Done</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-100 inline-block" />Pending</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={choresByMember} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} allowDecimals={false} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: 10, border: "1px solid #e5e7eb", fontSize: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}
                cursor={{ fill: "#f3f4f6" }}
              />
              <Bar dataKey="completed" name="Completed" fill="#6366f1" radius={[5, 5, 0, 0]} maxBarSize={32} />
              <Bar dataKey="pending" name="Pending" fill="#e0e7ff" radius={[5, 5, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bills breakdown */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
          <div className="mb-5">
            <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">Bills Breakdown</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">Spending by category</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie
                    data={billsByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={46}
                    outerRadius={72}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {billsByCategory.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val: number) => `₱${val.toLocaleString("en-PH", { minimumFractionDigits: 2 })}`} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <p className="text-[11px] text-gray-400">Total</p>
                <p className="text-[15px] font-semibold text-gray-900">
                  &#x20B1;{bills.reduce((s, b) => s + b.amount, 0).toLocaleString("en-PH", { minimumFractionDigits: 0 })}
                </p>
              </div>
            </div>
            <div className="flex-1 space-y-2.5">
              {billsByCategory.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                <span className="text-[12px] text-gray-600 dark:text-gray-400 flex-1 truncate">{item.name}</span>
                  <span className="text-[12px] font-medium text-gray-900 dark:text-white">₱{item.value.toLocaleString("en-PH", { minimumFractionDigits: 0 })}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming bills */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">Upcoming Bills</h3>
              <p className="text-[12px] text-gray-400 dark:text-gray-500 mt-0.5">Next due payments</p>
            </div>
            <NavLink to="/dashboard/bills" className="inline-flex items-center gap-1 text-[12px] text-indigo-600 hover:underline">
              View all <ArrowRight className="w-3 h-3" />
            </NavLink>
          </div>
          <div className="space-y-3">
            {upcomingBills.map((bill) => {
              const daysUntil = Math.ceil(
                (new Date(bill.dueDate).getTime() - new Date("2026-03-09").getTime()) /
                  (1000 * 60 * 60 * 24)
              );
              const urgency = daysUntil <= 3 ? "urgent" : daysUntil <= 7 ? "soon" : "ok";
              return (
                <div
                  key={bill.id}
                  className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                    urgency === "urgent"
                      ? "bg-red-50 dark:bg-red-900/20 border-red-100 dark:border-red-900/30"
                      : urgency === "soon"
                      ? "bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-900/30"
                      : "bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      urgency === "urgent" ? "bg-red-100" : urgency === "soon" ? "bg-amber-100" : "bg-gray-200"
                    }`}>
                      <Receipt className={`w-4 h-4 ${urgency === "urgent" ? "text-red-500" : urgency === "soon" ? "text-amber-600" : "text-gray-500"}`} />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-gray-900 dark:text-white">{bill.name}</p>
                      <p className="text-[11px] text-gray-400">Due {bill.dueDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                <p className="text-[13px] font-semibold text-gray-900 dark:text-white">₱{bill.amount.toLocaleString("en-PH", { minimumFractionDigits: 0 })}</p>
                    <p className={`text-[10px] font-medium ${urgency === "urgent" ? "text-red-500" : urgency === "soon" ? "text-amber-600" : "text-gray-400"}`}>
                      {daysUntil <= 0 ? "Overdue" : `${daysUntil}d left`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pending Chores */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">Pending Chores</h3>
              <p className="text-[12px] text-gray-400 dark:text-gray-500 mt-0.5">{pendingChores} tasks remaining</p>
            </div>
            <NavLink to="/dashboard/chores" className="inline-flex items-center gap-1 text-[12px] text-indigo-600 hover:underline">
              View all <ArrowRight className="w-3 h-3" />
            </NavLink>
          </div>
          <div className="space-y-2.5">
            {chores
              .filter((c) => !c.completed)
              .slice(0, 4)
              .map((chore) => {
                const member = members.find((m) => m.id === chore.assignedTo);
                const scheduleColors: Record<string, string> = {
                  daily: "bg-indigo-100 text-indigo-700",
                  weekly: "bg-amber-100 text-amber-700",
                  monthly: "bg-emerald-100 text-emerald-700",
                };
                return (
                  <div
                    key={chore.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-[13px] font-medium text-indigo-700 flex-shrink-0">
                      {member?.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-gray-900 dark:text-white truncate">{chore.title}</p>
                      <p className="text-[11px] text-gray-400">{member?.name}</p>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${scheduleColors[chore.schedule] || "bg-gray-100 text-gray-600"}`}>
                      {scheduleLabels[chore.schedule]}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm">
          <div className="mb-5">
            <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">Recent Alerts</h3>
            <p className="text-[12px] text-gray-400 mt-0.5">{recentNotifs.length} unread</p>
          </div>
          <div className="space-y-2.5">
            {recentNotifs.length === 0 ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                </div>
                <p className="text-[13px] font-medium text-gray-700">All caught up!</p>
                <p className="text-[11px] text-gray-400 mt-0.5">No new notifications</p>
              </div>
            ) : (
              recentNotifs.map((n) => {
                const typeStyle = {
                  warning: { bg: "bg-amber-50", icon: "text-amber-500", border: "border-amber-100" },
                  error: { bg: "bg-red-50", icon: "text-red-500", border: "border-red-100" },
                  success: { bg: "bg-emerald-50", icon: "text-emerald-500", border: "border-emerald-100" },
                  info: { bg: "bg-blue-50", icon: "text-blue-500", border: "border-blue-100" },
                }[n.type];
                return (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 p-3 rounded-xl border ${typeStyle.bg} ${typeStyle.border}`}
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      {n.type === "success" ? (
                        <CheckCircle2 className={`w-4 h-4 ${typeStyle.icon}`} />
                      ) : n.type === "info" ? (
                        <Clock className={`w-4 h-4 ${typeStyle.icon}`} />
                      ) : (
                        <AlertTriangle className={`w-4 h-4 ${typeStyle.icon}`} />
                      )}
                    </div>
                    <p className="text-[12px] text-gray-700 dark:text-gray-300 leading-snug">{n.message}</p>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({
  icon: Icon,
  iconBg,
  iconColor,
  label,
  value,
  sub,
  subColor,
  progress,
  progressColor,
}: {
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  sub: string;
  subColor: string;
  gradient: string;
  progress: number;
  progressColor: string;
}) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <span className={`text-[12px] font-medium ${subColor}`}>{sub}</span>
      </div>
      <p className="text-[26px] font-bold text-gray-900 dark:text-white leading-none mb-1">{value}</p>
      <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide mb-3">{label}</p>
      <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${progressColor} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  );
}
