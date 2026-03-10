import { useHousehold } from "./household-context";
import { ClipboardList, ShoppingCart, CheckCircle2, Clock, Trophy, TrendingUp } from "lucide-react";

const memberGradients = [
  { from: "from-amber-400", to: "to-orange-500",   light: "bg-amber-50",   text: "text-amber-700",   ring: "ring-amber-200",   bar: "bg-amber-500" },
  { from: "from-blue-500",  to: "to-indigo-600",   light: "bg-blue-50",    text: "text-blue-700",    ring: "ring-blue-200",    bar: "bg-blue-500" },
  { from: "from-pink-500",  to: "to-rose-500",     light: "bg-pink-50",    text: "text-pink-700",    ring: "ring-pink-200",    bar: "bg-pink-500" },
  { from: "from-emerald-500",to: "to-teal-600",    light: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-200", bar: "bg-emerald-500" },
];

export function MembersPage() {
  const { members, chores, groceryItems } = useHousehold();

  // Sort by completion rate descending for leaderboard order
  const sortedMembers = [...members].sort((a, b) => {
    const rateA = chores.filter((c) => c.assignedTo === a.id).length
      ? chores.filter((c) => c.assignedTo === a.id && c.completed).length /
        chores.filter((c) => c.assignedTo === a.id).length
      : 0;
    const rateB = chores.filter((c) => c.assignedTo === b.id).length
      ? chores.filter((c) => c.assignedTo === b.id && c.completed).length /
        chores.filter((c) => c.assignedTo === b.id).length
      : 0;
    return rateB - rateA;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-gradient-to-r dark:from-slate-700 dark:to-slate-800 border border-gray-100 dark:border-transparent p-6 shadow-sm dark:shadow-lg">
        <div className="absolute inset-0 opacity-10 dark:block hidden" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-widest text-slate-400 dark:text-slate-300 mb-1">Household</p>
          <h1 className="text-[26px] font-bold leading-tight text-gray-900 dark:text-white">Members</h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-200 mt-1">View household members, their roles, and chore performance.</p>
        </div>
      </div>

      {/* Leaderboard header */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
            <Trophy className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-gray-900 dark:text-white">Household Leaderboard</h3>
            <p className="text-[11px] text-gray-400 dark:text-gray-500">Ranked by chore completion rate</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {sortedMembers.map((member, rank) => {
            const memberChores = chores.filter((c) => c.assignedTo === member.id);
            const completedCount = memberChores.filter((c) => c.completed).length;
            const rate = memberChores.length ? Math.round((completedCount / memberChores.length) * 100) : 0;
            const g = memberGradients[members.findIndex((m) => m.id === member.id) % memberGradients.length];
            return (
              <div key={member.id} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center border border-gray-100 dark:border-gray-700">
                <div className="text-[11px] text-gray-400 mb-1">
                  {rank === 0 ? "🥇" : rank === 1 ? "🥈" : rank === 2 ? "🥉" : `#${rank + 1}`}
                </div>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${g.from} ${g.to} flex items-center justify-center text-white text-[14px] font-bold mx-auto mb-1`}>
                  {member.avatar}
                </div>
                <p className="text-[12px] font-semibold text-gray-900 dark:text-white">{member.name}</p>
                <p className="text-[10px] text-gray-400 dark:text-gray-500">{rate}% done</p>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-[13px] text-gray-500 dark:text-gray-400">{members.length} family members</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {members.map((member, index) => {
          const g = memberGradients[index % memberGradients.length];
          const memberChores = chores.filter((c) => c.assignedTo === member.id);
          const completedChores = memberChores.filter((c) => c.completed).length;
          const pendingChores = memberChores.filter((c) => !c.completed).length;
          const groceryAdded = groceryItems.filter((gr) => gr.addedBy === member.id).length;
          const completionRate = memberChores.length
            ? Math.round((completedChores / memberChores.length) * 100)
            : 0;

          return (
            <div key={member.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="px-6 pt-6 pb-6">
                <div className="flex items-center gap-4 mb-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${g.from} ${g.to} flex items-center justify-center text-white text-[22px] font-bold ring-4 ring-white dark:ring-gray-900 shadow-lg`}>
                    {member.avatar}
                  </div>
                  <div className="pb-0">
                    <h3 className="text-[17px] font-bold text-gray-900 dark:text-white">{member.name}</h3>
                    <p className="text-[12px] text-gray-400 dark:text-gray-500">{member.role}</p>
                  </div>
                  {completionRate >= 80 && (
                    <div className="ml-auto">
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 font-medium border border-amber-100 dark:border-amber-800">
                        🏆 Top Performer
                      </span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className={`${g.light} dark:bg-gray-800 rounded-xl p-3 text-center`}>
                    <ClipboardList className={`w-4 h-4 mx-auto mb-1.5 ${g.text}`} />
                    <p className="text-[18px] font-bold text-gray-900 dark:text-white">{memberChores.length}</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Chores</p>
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-3 text-center">
                    <CheckCircle2 className="w-4 h-4 mx-auto mb-1.5 text-emerald-600" />
                    <p className="text-[18px] font-bold text-gray-900 dark:text-white">{completedChores}</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Done</p>
                  </div>
                  <div className="bg-sky-50 dark:bg-sky-900/20 rounded-xl p-3 text-center">
                    <ShoppingCart className="w-4 h-4 mx-auto mb-1.5 text-sky-600" />
                    <p className="text-[18px] font-bold text-gray-900 dark:text-white">{groceryAdded}</p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Groceries</p>
                  </div>
                </div>

                {/* Completion rate */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
                      <span className="text-[12px] text-gray-500 dark:text-gray-400">Completion Rate</span>
                    </div>
                    <span className={`text-[13px] font-bold ${g.text}`}>{completionRate}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${g.bar} rounded-full transition-all duration-500`}
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                </div>

                {pendingChores > 0 && (
                  <div className="mt-3 flex items-center gap-2 text-[12px] text-amber-600 bg-amber-50 dark:bg-amber-900/20 px-3 py-2 rounded-xl">
                    <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                    {pendingChores} pending chore{pendingChores > 1 ? "s" : ""}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
