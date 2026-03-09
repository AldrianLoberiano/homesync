import { useState } from "react";
import { useHousehold } from "./household-context";
import {
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  DollarSign,
} from "lucide-react";

export function BillsPage() {
  const { bills, toggleBill, addBill, deleteBill } = useHousehold();
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<"all" | "paid" | "unpaid">("all");

  const [newName, setNewName] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newDueDate, setNewDueDate] = useState("");
  const [newCategory, setNewCategory] = useState("Utilities");

  const filtered = bills.filter((b) => {
    if (filter === "paid") return b.paid;
    if (filter === "unpaid") return !b.paid;
    return true;
  });

  const totalPaid = bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const totalUnpaid = bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);

  const handleAdd = () => {
    if (!newName.trim() || !newAmount) return;
    addBill({
      name: newName,
      amount: parseFloat(newAmount),
      dueDate: newDueDate || "2026-03-30",
      category: newCategory,
      paid: false,
      recurring: true,
    });
    setNewName("");
    setNewAmount("");
    setNewDueDate("");
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-border p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <p className="text-[12px] text-muted-foreground">Paid</p>
            <p className="text-[20px]">${totalPaid.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-border p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <p className="text-[12px] text-muted-foreground">Unpaid</p>
            <p className="text-[20px]">${totalUnpaid.toFixed(2)}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-border p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <p className="text-[12px] text-muted-foreground">Total</p>
            <p className="text-[20px]">${(totalPaid + totalUnpaid).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex gap-2">
          {(["all", "unpaid", "paid"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-[13px] capitalize transition-colors ${
                filter === f
                  ? "bg-indigo-600 text-white"
                  : "bg-white border border-border text-gray-600 hover:bg-gray-50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Bill
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-xl border border-border p-5 space-y-4">
          <h3 className="text-[15px]">New Bill</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Bill name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <input
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Amount"
              type="number"
              step="0.01"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
            />
            <input
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              type="date"
              value={newDueDate}
              onChange={(e) => setNewDueDate(e.target.value)}
            />
            <select
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              <option>Utilities</option>
              <option>Services</option>
              <option>Entertainment</option>
              <option>Housing</option>
              <option>Insurance</option>
              <option>Other</option>
            </select>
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

      {/* Bills list */}
      <div className="space-y-3">
        {filtered.map((bill) => {
          const daysUntil = Math.ceil(
            (new Date(bill.dueDate).getTime() - new Date("2026-03-09").getTime()) /
              (1000 * 60 * 60 * 24)
          );
          const isUrgent = !bill.paid && daysUntil <= 3;
          const isOverdue = !bill.paid && daysUntil < 0;

          return (
            <div
              key={bill.id}
              className={`bg-white rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center gap-4 transition-all ${
                isUrgent ? "border-red-200 bg-red-50/30" : "border-border"
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button
                  onClick={() => toggleBill(bill.id)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                    bill.paid
                      ? "bg-green-100 text-green-600"
                      : "bg-gray-100 text-gray-400 hover:bg-green-50 hover:text-green-500"
                  }`}
                >
                  {bill.paid ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    <Clock className="w-5 h-5" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4
                      className={`text-[14px] ${
                        bill.paid ? "line-through text-muted-foreground" : ""
                      }`}
                    >
                      {bill.name}
                    </h4>
                    {bill.recurring && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600">
                        Recurring
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-muted-foreground">
                    {bill.category} &middot; Due {bill.dueDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-6">
                <div className="text-right">
                  <p className="text-[18px]">${bill.amount.toFixed(2)}</p>
                  {bill.paid ? (
                    <span className="text-[11px] text-green-600">Paid</span>
                  ) : isOverdue ? (
                    <span className="text-[11px] text-red-500">Overdue</span>
                  ) : (
                    <span
                      className={`text-[11px] ${
                        isUrgent ? "text-red-500" : "text-amber-500"
                      }`}
                    >
                      {daysUntil} days left
                    </span>
                  )}
                </div>
                <button
                  onClick={() => deleteBill(bill.id)}
                  className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
