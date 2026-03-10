import { useState } from "react";
import { useHousehold } from "./household-context";
import { Plus, Trash2, ShoppingCart, Check, Package } from "lucide-react";

const categoryEmoji: Record<string, string> = {
  General: "🛒", Dairy: "🥛", Meat: "🥩", Vegetables: "🥦",
  Grains: "🌾", Bakery: "🍞", Beverages: "🧃", Snacks: "🍿",
};

export function GroceryPage() {
  const { groceryItems, members, toggleGroceryItem, addGroceryItem, deleteGroceryItem } =
    useHousehold();
  const [showAdd, setShowAdd] = useState(false);
  const [filterCategory, setFilterCategory] = useState("all");

  const [newName, setNewName] = useState("");
  const [newQty, setNewQty] = useState("1");
  const [newUnit, setNewUnit] = useState("pcs");
  const [newCategory, setNewCategory] = useState("General");

  const categories = [...new Set(groceryItems.map((i) => i.category))];
  const filtered = filterCategory === "all" ? groceryItems : groceryItems.filter((i) => i.category === filterCategory);
  const toBuy = groceryItems.filter((i) => !i.purchased).length;
  const purchased = groceryItems.filter((i) => i.purchased).length;
  const purchasedPct = groceryItems.length ? Math.round((purchased / groceryItems.length) * 100) : 0;

  const handleAdd = () => {
    if (!newName.trim()) return;
    addGroceryItem({
      name: newName, quantity: parseInt(newQty) || 1, unit: newUnit,
      addedBy: "1", purchased: false, category: newCategory,
    });
    setNewName(""); setNewQty("1"); setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="relative rounded-2xl overflow-hidden bg-white dark:bg-gradient-to-r dark:from-slate-700 dark:to-slate-800 border border-gray-100 dark:border-transparent p-6 shadow-sm dark:shadow-lg">
        <div className="absolute inset-0 opacity-10 dark:block hidden" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />
        <div className="relative z-10">
          <p className="text-[11px] uppercase tracking-widest text-slate-400 dark:text-slate-300 mb-1">Household</p>
          <h1 className="text-[26px] font-bold leading-tight text-gray-900 dark:text-white">Grocery List</h1>
          <p className="text-[13px] text-slate-500 dark:text-slate-200 mt-1">Keep track of everything you need to buy at the store.</p>
        </div>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">To Buy</p>
            <p className="text-[22px] font-bold text-gray-900 dark:text-white">{toBuy}</p>
            <p className="text-[11px] text-emerald-600">items remaining</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
            <Check className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Purchased</p>
            <p className="text-[22px] font-bold text-gray-900 dark:text-white">{purchased}</p>
            <p className="text-[11px] text-blue-600">{purchasedPct}% done</p>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
            <Package className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="flex-1">
            <p className="text-[11px] text-gray-400 dark:text-gray-500 uppercase tracking-wide">Total Items</p>
            <p className="text-[22px] font-bold text-gray-900 dark:text-white">{groceryItems.length}</p>
            <div className="mt-1.5 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${purchasedPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Actions row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterCategory("all")}
            className={`px-3 py-1.5 rounded-xl text-[13px] font-medium transition-all ${
              filterCategory === "all"
                ? "bg-emerald-600 text-white shadow-sm shadow-emerald-200"
                : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            All ({groceryItems.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-[13px] font-medium transition-all ${
                filterCategory === cat
                  ? "bg-emerald-600 text-white shadow-sm shadow-emerald-200"
                  : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
              }`}
            >
              {categoryEmoji[cat] || "📦"} {cat}
            </button>
          ))}
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-sm shadow-emerald-200 text-[13px] font-medium flex-shrink-0"
        >
          <Plus className="w-4 h-4" />
          Add Item
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm space-y-4">
          <h3 className="text-[15px] font-semibold text-gray-900 dark:text-white">Add Grocery Item</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-400" placeholder="Item name..." value={newName} onChange={(e) => setNewName(e.target.value)} />
            <div className="flex gap-2">
              <input className="w-20 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-400" placeholder="Qty" type="number" min="1" value={newQty} onChange={(e) => setNewQty(e.target.value)} />
              <select className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-400" value={newUnit} onChange={(e) => setNewUnit(e.target.value)}>
                <option>pcs</option><option>kg</option><option>liters</option><option>packs</option><option>loaf</option><option>dozen</option>
              </select>
            </div>
            <select className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-400" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
              <option>General</option><option>Dairy</option><option>Meat</option><option>Vegetables</option><option>Grains</option><option>Bakery</option><option>Beverages</option><option>Snacks</option>
            </select>
            <div className="flex gap-2">
              <button onClick={handleAdd} className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors text-[13px] font-medium">Add</button>
              <button onClick={() => setShowAdd(false)} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-[13px]">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Grocery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((item) => {
          const addedByMember = members.find((m) => m.id === item.addedBy);
          const emoji = categoryEmoji[item.category] || "📦";
          return (
            <div
              key={item.id}
              className={`bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 shadow-sm transition-all hover:shadow-md ${
                item.purchased ? "opacity-60" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-xl flex-shrink-0">
                    {emoji}
                  </div>
                  <div>
                    <h4 className={`text-[14px] font-semibold leading-tight ${
                      item.purchased ? "line-through text-gray-400" : "text-gray-900 dark:text-white"
                    }`}>
                      {item.name}
                    </h4>
                    <p className="text-[12px] text-gray-400 dark:text-gray-500">
                      {item.quantity} {item.unit}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium flex-shrink-0">
                  {item.category}
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-800">
                <p className="text-[11px] text-gray-400 dark:text-gray-500">
                  by {addedByMember?.name}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleGroceryItem(item.id)}
                    className={`w-8 h-8 rounded-xl transition-all flex items-center justify-center ${
                      item.purchased
                        ? "bg-emerald-100 text-emerald-600"
                        : "hover:bg-emerald-50 text-gray-300 hover:text-emerald-600"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteGroceryItem(item.id)}
                    className="w-8 h-8 rounded-xl hover:bg-red-50 text-gray-300 hover:text-red-500 transition-colors flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
