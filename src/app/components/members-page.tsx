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
      {/* Leaderboard header */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-5 shadow-lg shadow-indigo-200/40">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
            <Trophy className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-white">Household Leaderboard</h3>
            <p className="text-[11px] text-indigo-200">Ranked by chore completion rate</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {sortedMembers.map((member, rank) => {
            const memberChores = chores.filter((c) => c.assignedTo === member.id);
            const completedCount = memberChores.filter((c) => c.completed).length;
            const rate = memberChores.length ? Math.round((completedCount / memberChores.length) * 100) : 0;
            const g = memberGradients[members.findIndex((m) => m.id === member.id) % memberGradients.length];
            return (
              <div key={member.id} className="bg-white/10 rounded-xl p-3 text-center backdrop-blur-sm">
                <div className="text-[11px] text-indigo-200 mb-1">
                  {rank === 0 ? "🥇" : rank === 1 ? "🥈" : rank === 2 ? "🥉" : `#${rank + 1}`}
                </div>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${g.from} ${g.to} flex items-center justify-center text-white text-[14px] font-bold mx-auto mb-1`}>
                  {member.avatar}
                </div>
                <p className="text-[12px] font-semibold text-white">{member.name}</p>
                <p className="text-[10px] text-indigo-200">{rate}% done</p>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-[13px] text-gray-500">{members.length} family members</p>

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
            <div key={member.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Header band */}
              <div className={`relative h-20 bg-gradient-to-r ${g.from} ${g.to} overflow-hidden`}>
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/30" />
                  <div className="absolute -bottom-6 -left-2 w-20 h-20 rounded-full bg-white/20" />
                </div>
                <div className="absolute top-3 right-4 text-[11px] text-white/70 font-medium uppercase tracking-wide">
                  {member.role}
                </div>
              </div>

              <div className="px-6 pb-6 -mt-7">
                <div className="flex items-end gap-4 mb-5">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${g.from} ${g.to} flex items-center justify-center text-white text-[22px] font-bold ring-4 ring-white shadow-lg`}>
                    {member.avatar}
                  </div>
                  <div className="pb-1">
                    <h3 className="text-[17px] font-bold text-gray-900">{member.name}</h3>
                    <p className="text-[12px] text-gray-400">{member.role}</p>
                  </div>
                  {completionRate >= 80 && (
                    <div className="ml-auto pb-1">
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-amber-50 text-amber-700 font-medium border border-amber-100">
                        🏆 Top Performer
                      </span>
                    </div>
                  )}
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className={`${g.light} rounded-xl p-3 text-center`}>
                    <ClipboardList className={`w-4 h-4 mx-auto mb-1.5 ${g.text}`} />
                    <p className="text-[18px] font-bold text-gray-900">{memberChores.length}</p>
                    <p className="text-[10px] text-gray-400">Chores</p>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-3 text-center">
                    <CheckCircle2 className="w-4 h-4 mx-auto mb-1.5 text-emerald-600" />
                    <p className="text-[18px] font-bold text-gray-900">{completedChores}</p>
                    <p className="text-[10px] text-gray-400">Done</p>
                  </div>
                  <div className="bg-sky-50 rounded-xl p-3 text-center">
                    <ShoppingCart className="w-4 h-4 mx-auto mb-1.5 text-sky-600" />
                    <p className="text-[18px] font-bold text-gray-900">{groceryAdded}</p>
                    <p className="text-[10px] text-gray-400">Groceries</p>
                  </div>
                </div>

                {/* Completion rate */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-gray-400" />
                      <span className="text-[12px] text-gray-500">Completion Rate</span>
                    </div>
                    <span className={`text-[13px] font-bold ${g.text}`}>{completionRate}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${g.bar} rounded-full transition-all duration-500`}
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                </div>

                {pendingChores > 0 && (
                  <div className="mt-3 flex items-center gap-2 text-[12px] text-amber-600 bg-amber-50 px-3 py-2 rounded-xl">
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
