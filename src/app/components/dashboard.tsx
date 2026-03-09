import {
  ClipboardList,
  ShoppingCart,
  Receipt,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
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

export function Dashboard() {
  const { chores, groceryItems, bills, members, notifications } = useHousehold();

  const completedChores = chores.filter((c) => c.completed).length;
  const pendingChores = chores.filter((c) => !c.completed).length;
  const unpaidBills = bills.filter((b) => !b.paid);
  const totalBillsDue = unpaidBills.reduce((s, b) => s + b.amount, 0);
  const groceryToBuy = groceryItems.filter((i) => !i.purchased).length;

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

  const recentNotifs = notifications.filter((n) => !n.read).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <SummaryCard
          icon={ClipboardList}
          iconBg="bg-indigo-100"
          iconColor="text-indigo-600"
          label="Chores Today"
          value={`${completedChores}/${chores.length}`}
          sub={`${pendingChores} pending`}
          subColor="text-amber-600"
        />
        <SummaryCard
          icon={ShoppingCart}
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
          label="Grocery Items"
          value={String(groceryToBuy)}
          sub="items to buy"
          subColor="text-emerald-600"
        />
        <SummaryCard
          icon={Receipt}
          iconBg="bg-amber-100"
          iconColor="text-amber-600"
          label="Bills Due"
          value={`$${totalBillsDue.toFixed(0)}`}
          sub={`${unpaidBills.length} unpaid`}
          subColor="text-red-500"
        />
        <SummaryCard
          icon={TrendingUp}
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
          label="Completion Rate"
          value={`${chores.length ? Math.round((completedChores / chores.length) * 100) : 0}%`}
          sub="this week"
          subColor="text-muted-foreground"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chores by member chart */}
        <div className="bg-white rounded-xl border border-border p-6">
          <h3 className="text-[15px] mb-4">Chores by Member</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={choresByMember}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="completed" name="Completed" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" name="Pending" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bills breakdown */}
        <div className="bg-white rounded-xl border border-border p-6">
          <h3 className="text-[15px] mb-4">Bills Breakdown</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie
                  data={billsByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {billsByCategory.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(val: number) => `$${val.toFixed(2)}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {billsByCategory.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                  <span className="text-[13px] text-gray-600">{item.name}</span>
                  <span className="text-[13px] ml-auto">${item.value.toFixed(0)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming bills */}
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px]">Upcoming Bills</h3>
            <NavLink to="/dashboard/bills" className="text-[13px] text-indigo-600 hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </NavLink>
          </div>
          <div className="space-y-3">
            {upcomingBills.map((bill) => {
              const daysUntil = Math.ceil(
                (new Date(bill.dueDate).getTime() - new Date("2026-03-09").getTime()) /
                  (1000 * 60 * 60 * 24)
              );
              return (
                <div
                  key={bill.id}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div>
                    <p className="text-[13px]">{bill.name}</p>
                    <p className="text-[11px] text-muted-foreground">
                      Due {bill.dueDate}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[13px]">${bill.amount.toFixed(2)}</p>
                    <p
                      className={`text-[11px] ${
                        daysUntil <= 3 ? "text-red-500" : "text-amber-500"
                      }`}
                    >
                      {daysUntil <= 0 ? "Overdue" : `${daysUntil} days left`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pending Chores */}
        <div className="bg-white rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px]">Pending Chores</h3>
            <NavLink to="/dashboard/chores" className="text-[13px] text-indigo-600 hover:underline flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </NavLink>
          </div>
          <div className="space-y-3">
            {chores
              .filter((c) => !c.completed)
              .slice(0, 4)
              .map((chore) => {
                const member = members.find((m) => m.id === chore.assignedTo);
                return (
                  <div
                    key={chore.id}
                    className="flex items-center gap-3 py-2 border-b border-border last:border-0"
                  >
                    <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-[11px] text-indigo-700">
                      {member?.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] truncate">{chore.title}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {member?.name} &middot; {chore.schedule}
                      </p>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                      Pending
                    </span>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl border border-border p-6">
          <h3 className="text-[15px] mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {recentNotifs.length === 0 ? (
              <div className="flex flex-col items-center py-6 text-muted-foreground">
                <CheckCircle2 className="w-8 h-8 mb-2 text-green-500" />
                <p className="text-[13px]">All caught up!</p>
              </div>
            ) : (
              recentNotifs.map((n) => (
                <div
                  key={n.id}
                  className="flex items-start gap-3 py-2 border-b border-border last:border-0"
                >
                  <div className="mt-0.5">
                    {n.type === "warning" || n.type === "error" ? (
                      <AlertTriangle
                        className={`w-4 h-4 ${
                          n.type === "error" ? "text-red-500" : "text-amber-500"
                        }`}
                      />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <p className="text-[13px] text-gray-600">{n.message}</p>
                </div>
              ))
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
}: {
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  label: string;
  value: string;
  sub: string;
  subColor: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-border p-5 flex items-center gap-4">
      <div className={`w-11 h-11 rounded-lg ${iconBg} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <div>
        <p className="text-[12px] text-muted-foreground">{label}</p>
        <p className="text-[22px]">{value}</p>
        <p className={`text-[11px] ${subColor}`}>{sub}</p>
      </div>
    </div>
  );
}