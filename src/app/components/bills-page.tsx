import { useState } from "react";
import { useHousehold } from "./household-context";
import {
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  DollarSign,
  RefreshCw,
  Zap,
  Wifi,
  Home,
  Film,
  Shield,
  Smartphone,
  Banknote,
  CreditCard,
  X,
} from "lucide-react";

const PAYMENT_METHODS = [
  { id: "GCash",         label: "GCash",         icon: Smartphone, color: "text-blue-600",   bg: "bg-blue-50",    border: "border-blue-200",   active: "ring-blue-400 border-blue-400" },
  { id: "Maya",          label: "Maya",          icon: Smartphone, color: "text-green-600",  bg: "bg-green-50",   border: "border-green-200",  active: "ring-green-400 border-green-400" },
  { id: "Cash",          label: "Cash",          icon: Banknote,   color: "text-amber-600",  bg: "bg-amber-50",   border: "border-amber-200",  active: "ring-amber-400 border-amber-400" },
  { id: "Bank Transfer", label: "Bank Transfer", icon: CreditCard, color: "text-indigo-600", bg: "bg-indigo-50",  border: "border-indigo-200", active: "ring-indigo-400 border-indigo-400" },
];

const categoryConfig: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; bg: string }> = {
  Utilities:     { icon: Zap,       color: "text-amber-600",  bg: "bg-amber-50" },
  Services:      { icon: Wifi,      color: "text-blue-600",   bg: "bg-blue-50" },
  Entertainment: { icon: Film,      color: "text-pink-600",   bg: "bg-pink-50" },
  Housing:       { icon: Home,      color: "text-indigo-600", bg: "bg-indigo-50" },
  Insurance:     { icon: Shield,    color: "text-emerald-600",bg: "bg-emerald-50" },
  Other:         { icon: DollarSign,color: "text-gray-600",   bg: "bg-gray-100" },
};

export function BillsPage() {
  const { bills, toggleBill, payBill, addBill, deleteBill } = useHousehold();
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState<"all" | "paid" | "unpaid">("all");
  const [payingBillId, setPayingBillId] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<string>("GCash");

  const payingBill = bills.find((b) => b.id === payingBillId);

  const handleConfirmPayment = () => {
    if (!payingBillId) return;
    payBill(payingBillId, selectedMethod);
    setPayingBillId(null);
  };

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
  const paidPct = bills.length ? Math.round((bills.filter((b) => b.paid).length / bills.length) * 100) : 0;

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
      {/* Page Header */}
      <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-gradient-to-r dark:from-slate-700 dark:to-slate-800 border border-gray-100 dark:border-transparent p-6 shadow-sm dark:shadow-lg">
        <div className="absolute inset-0 opacity-10 dark:block hidden" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-widest text-slate-400 dark:text-slate-300 mb-1">Household</p>
          <h1 className="text-[26px] font-bold leading-tight text-gray-900 dark:text-white">Bills</h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-200 mt-1">Track, manage, and pay your household bills on time.</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <span className="text-[11px] text-gray-400 dark:text-gray-500">{paidPct}% paid</span>
          </div>
          <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Paid</p>
          <p className="text-[24px] font-bold text-gray-900 dark:text-white">₱{totalPaid.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</p>
          <div className="mt-2 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${paidPct}%` }} />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <span className="text-[11px] text-red-400">{bills.filter((b) => !b.paid).length} bills</span>
          </div>
          <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Unpaid</p>
          <p className="text-[24px] font-bold text-gray-900 dark:text-white">₱{totalUnpaid.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</p>
          <div className="mt-2 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-red-400 rounded-full" style={{ width: `${100 - paidPct}%` }} />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-indigo-600" />
            </div>
            <span className="text-[11px] text-gray-400 dark:text-gray-500">{bills.length} bills total</span>
          </div>
          <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Total</p>
          <p className="text-[24px] font-bold text-gray-900 dark:text-white">₱{(totalPaid + totalUnpaid).toLocaleString("en-PH", { minimumFractionDigits: 2 })}</p>
          <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: "100%" }} />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex gap-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-xl p-1 shadow-sm w-fit">
          {(["all", "unpaid", "paid"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-lg text-[13px] capitalize transition-all font-medium ${
                filter === f
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 text-[13px] font-medium"
        >
          <Plus className="w-4 h-4" />
          Add Bill
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm space-y-4">
          <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">New Bill</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Bill name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <input
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Amount"
              type="number"
              step="0.01"
              value={newAmount}
              onChange={(e) => setNewAmount(e.target.value)}
            />
            <input
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
              type="date"
              value={newDueDate}
              onChange={(e) => setNewDueDate(e.target.value)}
            />
            <select
              className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-indigo-400"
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
            <button onClick={handleAdd} className="px-5 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors text-[13px] font-medium">Add</button>
            <button onClick={() => setShowAdd(false)} className="px-5 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-[13px]">Cancel</button>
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
          const catCfg = categoryConfig[bill.category] || categoryConfig.Other;
          const CatIcon = catCfg.icon;

          return (
            <div
              key={bill.id}
              className={`bg-white dark:bg-gray-900 rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center gap-4 transition-all hover:shadow-md ${
                isOverdue ? "border-red-200 dark:border-red-900/40 bg-red-50/20 dark:bg-red-900/10" : isUrgent ? "border-amber-200 dark:border-amber-900/40 bg-amber-50/20 dark:bg-amber-900/10" : "border-gray-100 dark:border-gray-800 shadow-sm"
              }`}
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                {/* Category icon */}
                <div className={`w-11 h-11 rounded-xl ${catCfg.bg} flex items-center justify-center flex-shrink-0`}>
                  <CatIcon className={`w-5 h-5 ${catCfg.color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-0.5">
                    <h4 className={`text-[14px] font-semibold ${
                      bill.paid ? "line-through text-gray-400" : "text-gray-900 dark:text-white"
                    }`}>
                      {bill.name}
                    </h4>
                    {bill.recurring && (
                      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 font-medium">
                        <RefreshCw className="w-2.5 h-2.5" /> Recurring
                      </span>
                    )}
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${catCfg.bg} ${catCfg.color}`}>
                      {bill.category}
                    </span>
                  </div>
                  <p className="text-[12px] text-gray-400 dark:text-gray-500">Due {bill.dueDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-5 flex-shrink-0">
                <div className="text-right">
                  <p className="text-[20px] font-bold text-gray-900 dark:text-white">₱{bill.amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</p>
                  {bill.paid ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                      <CheckCircle2 className="w-3 h-3" /> Paid
                      {bill.paymentMethod && (
                        <span className="ml-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold">
                          {bill.paymentMethod}
                        </span>
                      )}
                    </span>
                  ) : isOverdue ? (
                    <span className="text-[11px] text-red-500 font-medium">Overdue</span>
                  ) : (
                    <span className={`text-[11px] font-medium ${
                      isUrgent ? "text-red-500" : "text-amber-600"
                    }`}>
                      {daysUntil}d left
                    </span>
                  )}
                </div>
                <button
                  onClick={() => bill.paid ? toggleBill(bill.id) : setPayingBillId(bill.id)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    bill.paid
                      ? "bg-emerald-100 text-emerald-600 hover:bg-emerald-200"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-400 hover:bg-emerald-50 hover:text-emerald-600"
                  }`}
                >
                  {bill.paid ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => deleteBill(bill.id)}
                  className="w-10 h-10 rounded-xl hover:bg-red-50 text-gray-300 hover:text-red-500 flex items-center justify-center transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Payment Method Modal */}
      {payingBillId && payingBill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setPayingBillId(null)}
          />

          {/* Modal */}
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 w-full max-w-md p-6 space-y-5">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[16px] font-semibold text-gray-900 dark:text-white">Mark as Paid</h3>
                <p className="text-[12px] text-gray-400 mt-0.5">Choose how you paid this bill</p>
              </div>
              <button
                onClick={() => setPayingBillId(null)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center text-gray-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bill summary */}
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-[14px] font-semibold text-gray-900 dark:text-white">{payingBill.name}</p>
                <p className="text-[12px] text-gray-400 mt-0.5">Due {payingBill.dueDate}</p>
              </div>
              <p className="text-[20px] font-bold text-gray-900 dark:text-white">
                &#x20B1;{payingBill.amount.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
              </p>
            </div>

            {/* Payment methods */}
            <div>
              <p className="text-[12px] text-gray-400 uppercase tracking-wide mb-3">Payment Method</p>
              <div className="grid grid-cols-2 gap-3">
                {PAYMENT_METHODS.map((method) => {
                  const Icon = method.icon;
                  const isActive = selectedMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method.id)}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all ${
                        isActive
                          ? `${method.bg} ${method.active} ring-2`
                          : `bg-white dark:bg-gray-800 ${method.border} hover:${method.bg}`
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg ${method.bg} flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-4 h-4 ${method.color}`} />
                      </div>
                      <span className={`text-[13px] font-medium ${isActive ? method.color : "text-gray-700 dark:text-gray-200"}`}>
                        {method.label}
                      </span>
                      {isActive && (
                        <CheckCircle2 className={`w-4 h-4 ml-auto flex-shrink-0 ${method.color}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button
                onClick={() => setPayingBillId(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-[13px] text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmPayment}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-semibold transition-colors shadow-sm shadow-emerald-200"
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
