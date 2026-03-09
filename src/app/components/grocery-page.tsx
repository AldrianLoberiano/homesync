import { useState } from "react";
import { useHousehold } from "./household-context";
import { Plus, Trash2, ShoppingCart, Check } from "lucide-react";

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

  const filtered =
    filterCategory === "all"
      ? groceryItems
      : groceryItems.filter((i) => i.category === filterCategory);

  const toBuy = groceryItems.filter((i) => !i.purchased).length;
  const purchased = groceryItems.filter((i) => i.purchased).length;

  const handleAdd = () => {
    if (!newName.trim()) return;
    addGroceryItem({
      name: newName,
      quantity: parseInt(newQty) || 1,
      unit: newUnit,
      addedBy: "1",
      purchased: false,
      category: newCategory,
    });
    setNewName("");
    setNewQty("1");
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-[13px]">
            <ShoppingCart className="w-4 h-4" />
            {toBuy} items to buy
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-[13px]">
            <Check className="w-4 h-4" />
            {purchased} purchased
          </div>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Item
        </button>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="bg-white rounded-xl border border-border p-5 space-y-4">
          <h3 className="text-[15px]">Add Grocery Item</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Item name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <div className="flex gap-2">
              <input
                className="w-20 px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="Qty"
                type="number"
                min="1"
                value={newQty}
                onChange={(e) => setNewQty(e.target.value)}
              />
              <select
                className="flex-1 px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
                value={newUnit}
                onChange={(e) => setNewUnit(e.target.value)}
              >
                <option>pcs</option>
                <option>kg</option>
                <option>liters</option>
                <option>packs</option>
                <option>loaf</option>
                <option>dozen</option>
              </select>
            </div>
            <select
              className="px-3 py-2 rounded-lg border border-border bg-input-background text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              <option>General</option>
              <option>Dairy</option>
              <option>Meat</option>
              <option>Vegetables</option>
              <option>Grains</option>
              <option>Bakery</option>
              <option>Beverages</option>
              <option>Snacks</option>
            </select>
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-[13px]"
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
        </div>
      )}

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterCategory("all")}
          className={`px-3 py-1.5 rounded-lg text-[13px] transition-colors ${
            filterCategory === "all"
              ? "bg-emerald-600 text-white"
              : "bg-white border border-border text-gray-600 hover:bg-gray-50"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-[13px] transition-colors ${
              filterCategory === cat
                ? "bg-emerald-600 text-white"
                : "bg-white border border-border text-gray-600 hover:bg-gray-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grocery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((item) => {
          const addedByMember = members.find((m) => m.id === item.addedBy);
          return (
            <div
              key={item.id}
              className={`bg-white rounded-xl border border-border p-4 transition-all ${
                item.purchased ? "opacity-60" : ""
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4
                    className={`text-[14px] ${
                      item.purchased ? "line-through text-muted-foreground" : ""
                    }`}
                  >
                    {item.name}
                  </h4>
                  <p className="text-[12px] text-muted-foreground">
                    {item.quantity} {item.unit}
                  </p>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                  {item.category}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] text-muted-foreground">
                  Added by {addedByMember?.name}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleGroceryItem(item.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      item.purchased
                        ? "bg-emerald-100 text-emerald-600"
                        : "hover:bg-emerald-50 text-gray-400 hover:text-emerald-600"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteGroceryItem(item.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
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
