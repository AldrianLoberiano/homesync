import { useHousehold } from "./household-context";
import { ClipboardList, ShoppingCart, CheckCircle2, Star } from "lucide-react";

const memberColors = [
  { bg: "bg-amber-100", text: "text-amber-700", bar: "bg-amber-200" },
  { bg: "bg-blue-100", text: "text-blue-700", bar: "bg-blue-200" },
  { bg: "bg-pink-100", text: "text-pink-700", bar: "bg-pink-200" },
  { bg: "bg-emerald-100", text: "text-emerald-700", bar: "bg-emerald-200" },
];

export function MembersPage() {
  const { members, chores, groceryItems } = useHousehold();

  return (
    <div className="space-y-6">
      <p className="text-[13px] text-gray-500">
        {members.length} family members
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {members.map((member, index) => {
          const color = memberColors[index % memberColors.length];
          const memberChores = chores.filter((c) => c.assignedTo === member.id);
          const completedChores = memberChores.filter((c) => c.completed).length;
          const pendingChores = memberChores.filter((c) => !c.completed).length;
          const groceryAdded = groceryItems.filter((g) => g.addedBy === member.id).length;
          const completionRate = memberChores.length
            ? Math.round((completedChores / memberChores.length) * 100)
            : 0;

          return (
            <div
              key={member.id}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden"
            >
              <div className={`h-16 ${color.bar}`} />
              <div className="px-6 pb-6 -mt-8">
                <div className="flex items-end gap-4 mb-4">
                  <div
                    className={`w-14 h-14 rounded-xl ${color.bg} flex items-center justify-center ${color.text} text-[22px] font-medium border-4 border-white shadow-sm`}
                  >
                    {member.avatar}
                  </div>
                  <div className="pb-1">
                    <h3 className="text-[16px] text-gray-900">{member.name}</h3>
                    <p className="text-[12px] text-gray-400">{member.role}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <ClipboardList className="w-4 h-4 mx-auto mb-1 text-indigo-500" />
                    <p className="text-[16px] text-gray-900">{memberChores.length}</p>
                    <p className="text-[11px] text-gray-400">Chores</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <CheckCircle2 className="w-4 h-4 mx-auto mb-1 text-emerald-500" />
                    <p className="text-[16px] text-gray-900">{completedChores}</p>
                    <p className="text-[11px] text-gray-400">Done</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <ShoppingCart className="w-4 h-4 mx-auto mb-1 text-emerald-500" />
                    <p className="text-[16px] text-gray-900">{groceryAdded}</p>
                    <p className="text-[11px] text-gray-400">Groceries</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[12px] text-gray-400">Completion Rate</span>
                    <span className="text-[12px] text-indigo-600">{completionRate}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-500 rounded-full transition-all"
                      style={{ width: `${completionRate}%` }}
                    />
                  </div>
                </div>

                {pendingChores > 0 && (
                  <div className="mt-3 flex items-center gap-2 text-[12px] text-amber-600">
                    <Star className="w-3 h-3" />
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
