import { useState } from "react";
import { useHousehold } from "./household-context";
import { Plus, Trash2, Check, Filter } from "lucide-react";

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[13px] text-muted-foreground">
            {chores.filter((c) => c.completed).length} of {chores.length} completed
          </p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Chore
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-xl border border-border p-5 space-y-4">
          <h3 className="text-[15px]">New Chore</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Chore title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <select
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={newAssignee}
              onChange={(e) => setNewAssignee(e.target.value)}
            >
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
            <select
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={newSchedule}
              onChange={(e) => setNewSchedule(e.target.value as any)}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
            </select>
            <input
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Category..."
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-[13px]"
            >
              Add
            </button>
            <button
              onClick={() => setShowAdd(false)}
              className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors text-[13px]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <select
          className="px-3 py-1.5 rounded-lg border border-border bg-white text-[13px]"
          value={filterSchedule}
          onChange={(e) => setFilterSchedule(e.target.value)}
        >
          <option value="all">All Schedules</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <select
          className="px-3 py-1.5 rounded-lg border border-border bg-white text-[13px]"
          value={filterMember}
          onChange={(e) => setFilterMember(e.target.value)}
        >
          <option value="all">All Members</option>
          {members.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      {/* Chores list */}
      <div className="bg-white rounded-xl border border-border overflow-hidden">
        <div className="hidden sm:grid grid-cols-[auto_1fr_120px_100px_100px_60px] gap-4 px-5 py-3 bg-gray-50 border-b border-border text-[12px] text-muted-foreground">
          <span className="w-6"></span>
          <span>Task</span>
          <span>Assigned To</span>
          <span>Schedule</span>
          <span>Category</span>
          <span></span>
        </div>
        {filtered.length === 0 ? (
          <div className="px-5 py-10 text-center text-muted-foreground text-[13px]">
            No chores found
          </div>
        ) : (
          filtered.map((chore) => {
            const member = members.find((m) => m.id === chore.assignedTo);
            return (
              <div
                key={chore.id}
                className="grid grid-cols-1 sm:grid-cols-[auto_1fr_120px_100px_100px_60px] gap-2 sm:gap-4 items-center px-5 py-3 border-b border-border last:border-0 hover:bg-gray-50 transition-colors"
              >
                <button
                  onClick={() => toggleChore(chore.id)}
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                    chore.completed
                      ? "bg-indigo-600 border-indigo-600"
                      : "border-gray-300 hover:border-indigo-400"
                  }`}
                >
                  {chore.completed && <Check className="w-3.5 h-3.5 text-white" />}
                </button>
                <span
                  className={`text-[13px] ${
                    chore.completed ? "line-through text-muted-foreground" : ""
                  }`}
                >
                  {chore.title}
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] text-indigo-700">
                    {member?.avatar}
                  </div>
                  <span className="text-[13px]">{member?.name}</span>
                </div>
                <span className="text-[12px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 w-fit capitalize">
                  {chore.schedule}
                </span>
                <span className="text-[12px] text-muted-foreground">{chore.category}</span>
                <button
                  onClick={() => deleteChore(chore.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors justify-self-end"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
