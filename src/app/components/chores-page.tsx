import { useState } from "react";
import { useHousehold } from "./household-context";
import { Plus, Trash2, Check, Filter, CalendarClock, Repeat, TrendingUp, History } from "lucide-react";

export function ChoresPage() {
  const { chores, members, toggleChore, addChore, deleteChore } = useHousehold();
  const [showAdd, setShowAdd] = useState(false);
  const [filterSchedule, setFilterSchedule] = useState<string>("all");
  const [filterMember, setFilterMember] = useState<string>("all");

  const [newTitle, setNewTitle] = useState("");
  const [newAssignee, setNewAssignee] = useState(members[0]?.id || "");
  const [newSchedule, setNewSchedule] = useState<"daily" | "weekly" | "monthly">("daily");
  const [newCategory, setNewCategory] = useState("");

  const filtered = chores.filter((c) => {
    if (filterSchedule !== "all" && c.schedule !== filterSchedule) return false;
    if (filterMember !== "all" && c.assignedTo !== filterMember) return false;
    return true;
  });

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    addChore({
      title: newTitle,
      assignedTo: newAssignee,
      schedule: newSchedule,
      completed: false,
      dueDate: "2026-03-09",
      category: newCategory || "General",
    });
    setNewTitle("");
    setNewCategory("");
    setShowAdd(false);
  };

  const completedCount = chores.filter((c) => c.completed).length;
  const completionRate = chores.length ? Math.round((completedCount / chores.length) * 100) : 0;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];
  const yesterdayCompleted = chores.filter((c) => c.completed && c.completedDate === yesterdayStr);

  const scheduleStyle: Record<string, { bg: string; text: string; label: string }> = {
    daily:   { bg: "bg-indigo-100", text: "text-indigo-700",  label: "Daily" },
    weekly:  { bg: "bg-amber-100",  text: "text-amber-700",   label: "Weekly" },
    monthly: { bg: "bg-emerald-100",text: "text-emerald-700", label: "Monthly" },
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-gradient-to-r dark:from-slate-700 dark:to-slate-800 border border-gray-100 dark:border-transparent p-6 shadow-sm dark:shadow-lg">
        <div className="absolute inset-0 opacity-10 dark:block hidden" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-widest text-slate-400 dark:text-slate-300 mb-1">Household</p>
          <h1 className="text-[26px] font-bold leading-tight text-gray-900 dark:text-white">Chores</h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-200 mt-1">Assign and track household tasks for every member.</p>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Completion</p>
            <p className="text-[20px] font-bold text-gray-900 dark:text-white">{completionRate}%</p>
            <div className="mt-1.5 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${completionRate}%` }} />
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
            <CalendarClock className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Pending</p>
            <p className="text-[20px] font-bold text-gray-900 dark:text-white">{chores.filter((c) => !c.completed).length}</p>
            <p className="text-[11px] text-amber-600">tasks left</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
            <Repeat className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Completed</p>
            <p className="text-[20px] font-bold text-gray-900 dark:text-white">{completedCount}</p>
            <p className="text-[11px] text-emerald-600">of {chores.length} tasks</p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[13px] text-gray-500">
            {completedCount} of {chores.length} completed
          </p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 text-[13px] font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Chore
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm space-y-4">
          <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">New Chore</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Chore title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <select
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={newAssignee}
              onChange={(e) => setNewAssignee(e.target.value)}
            >
              {members.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <select
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={newSchedule}
              onChange={(e) => setNewSchedule(e.target.value as any)}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            <input
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Category..."
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={handleAdd} className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-[13px] font-medium">Add</button>
            <button onClick={() => setShowAdd(false)} className="px-5 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-[13px]">Cancel</button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Filter className="w-4 h-4 text-gray-400" />
        <select
          className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-[13px] focus:outline-none"
          value={filterSchedule}
          onChange={(e) => setFilterSchedule(e.target.value)}
        >
          <option value="all">All Schedules</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <select
          className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 text-[13px] focus:outline-none"
          value={filterMember}
          onChange={(e) => setFilterMember(e.target.value)}
        >
          <option value="all">All Members</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
      </div>

      {/* Chores list */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden shadow-sm">
        <div className="hidden sm:grid grid-cols-[44px_1fr_140px_110px_110px_52px] gap-4 px-5 py-3 bg-gray-50/80 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-700 text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">
          <span></span>
          <span>Task</span>
          <span>Member</span>
          <span>Schedule</span>
          <span>Category</span>
          <span></span>
        </div>
        {filtered.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-3">
              <Check className="w-6 h-6 text-gray-300" />
            </div>
            <p className="text-[13px] text-gray-400">No chores found</p>
          </div>
        ) : (
          filtered.map((chore) => {
            const member = members.find((m) => m.id === chore.assignedTo);
            const ss = scheduleStyle[chore.schedule];
            return (
              <div
                key={chore.id}
                className={`grid grid-cols-1 sm:grid-cols-[44px_1fr_140px_110px_110px_52px] gap-2 sm:gap-4 items-center px-5 py-3.5 border-b border-gray-50 dark:border-gray-800 last:border-0 hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors ${chore.completed ? "opacity-60" : ""}`}
              >
                <button
                  onClick={() => toggleChore(chore.id)}
                  className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
                    chore.completed
                      ? "bg-indigo-600 border-indigo-600 shadow-sm shadow-indigo-200"
                      : "border-gray-300 hover:border-indigo-400"
                  }`}
                >
                  {chore.completed && <Check className="w-4 h-4 text-white" />}
                </button>
                <span className={`text-[13.5px] font-medium ${
                  chore.completed ? "line-through text-gray-400" : "text-gray-900 dark:text-white"
                }`}>
                  {chore.title}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 flex items-center justify-center text-[12px] font-semibold text-indigo-700">
                    {member?.avatar}
                  </div>
                  <span className="text-[13px] text-gray-700 dark:text-gray-300">{member?.name}</span>
                </div>
                <span className={`text-[11px] px-2.5 py-1 rounded-full font-medium w-fit ${ss?.bg} ${ss?.text}`}>
                  {ss?.label || chore.schedule}
                </span>
                <span className="text-[12px] text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-800 px-2.5 py-1 rounded-full w-fit">{chore.category}</span>
                <button
                  onClick={() => deleteChore(chore.id)}
                  className="w-9 h-9 rounded-xl hover:bg-red-50 text-gray-300 hover:text-red-500 flex items-center justify-center transition-colors justify-self-end"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Performed Yesterday — History */}
      {yesterdayCompleted.length > 0 && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
              <History className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold text-gray-900 dark:text-white">Performed Yesterday</h3>
              <p className="text-[11px] text-gray-400 dark:text-gray-500">Tasks completed yesterday · {yesterdayStr}</p>
            </div>
          </div>
          <div className="divide-y divide-gray-50 dark:divide-gray-800">
            {yesterdayCompleted.map((chore) => {
              const member = members.find((m) => m.id === chore.assignedTo);
              const ss = scheduleStyle[chore.schedule];
              return (
                <div key={chore.id} className="flex items-center gap-4 px-5 py-3.5">
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[13.5px] text-gray-400 dark:text-gray-500 line-through">{chore.title}</span>
                    <span className={`ml-2 text-[11px] px-2 py-0.5 rounded-full font-medium ${ss?.bg} ${ss?.text}`}>{chore.category}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center text-[12px] font-semibold text-gray-600 dark:text-gray-300">
                      {member?.avatar}
                    </div>
                    <span className="text-[12px] text-gray-500 dark:text-gray-400">{member?.name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
