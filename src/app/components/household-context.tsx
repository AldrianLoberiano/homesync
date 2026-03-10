import React, { createContext, useContext, useState, useCallback } from "react";

export interface FamilyMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

export interface Chore {
  id: string;
  title: string;
  assignedTo: string;
  schedule: "daily" | "weekly" | "monthly";
  completed: boolean;
  dueDate: string;
  category: string;
  completedDate?: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  addedBy: string;
  purchased: boolean;
  category: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  category: string;
  paid: boolean;
  recurring: boolean;
  paymentMethod?: string;
}

export interface Notification {
  id: string;
  message: string;
  type: "warning" | "info" | "success" | "error";
  timestamp: string;
  read: boolean;
}

interface HouseholdState {
  members: FamilyMember[];
  chores: Chore[];
  groceryItems: GroceryItem[];
  bills: Bill[];
  notifications: Notification[];
  toggleChore: (id: string) => void;
  addChore: (chore: Omit<Chore, "id">) => void;
  deleteChore: (id: string) => void;
  toggleGroceryItem: (id: string) => void;
  addGroceryItem: (item: Omit<GroceryItem, "id">) => void;
  deleteGroceryItem: (id: string) => void;
  toggleBill: (id: string) => void;
  payBill: (id: string, method: string) => void;
  addBill: (bill: Omit<Bill, "id">) => void;
  deleteBill: (id: string) => void;
  markNotificationRead: (id: string) => void;
}

const HouseholdContext = createContext<HouseholdState | null>(null);

const initialMembers: FamilyMember[] = [
  { id: "1", name: "Maria", avatar: "M", role: "Mother" },
  { id: "2", name: "Carlos", avatar: "C", role: "Father" },
  { id: "3", name: "Sofia", avatar: "S", role: "Daughter" },
  { id: "4", name: "Lucas", avatar: "L", role: "Son" },
];

const initialChores: Chore[] = [
  { id: "1", title: "Wash Dishes", assignedTo: "3", schedule: "daily", completed: false, dueDate: "2026-03-09", category: "Kitchen" },
  { id: "2", title: "Vacuum Living Room", assignedTo: "4", schedule: "weekly", completed: true, dueDate: "2026-03-08", category: "Living Room", completedDate: "2026-03-09" },
  { id: "3", title: "Do Laundry", assignedTo: "1", schedule: "weekly", completed: false, dueDate: "2026-03-10", category: "Laundry" },
  { id: "4", title: "Take Out Trash", assignedTo: "2", schedule: "daily", completed: false, dueDate: "2026-03-09", category: "General" },
  { id: "5", title: "Clean Bathroom", assignedTo: "3", schedule: "weekly", completed: false, dueDate: "2026-03-11", category: "Bathroom" },
  { id: "6", title: "Mow the Lawn", assignedTo: "2", schedule: "monthly", completed: true, dueDate: "2026-03-07", category: "Outdoors", completedDate: "2026-03-07" },
  { id: "7", title: "Organize Pantry", assignedTo: "1", schedule: "monthly", completed: false, dueDate: "2026-03-15", category: "Kitchen" },
  { id: "8", title: "Wipe Kitchen Counters", assignedTo: "4", schedule: "daily", completed: true, dueDate: "2026-03-09", category: "Kitchen", completedDate: "2026-03-09" },
  { id: "9", title: "Mop the Floor", assignedTo: "1", schedule: "weekly", completed: true, dueDate: "2026-03-09", category: "Living Room", completedDate: "2026-03-09" },
  { id: "10", title: "Clean Bathroom Sink", assignedTo: "2", schedule: "daily", completed: true, dueDate: "2026-03-09", category: "Bathroom", completedDate: "2026-03-09" },
];

const initialGroceryItems: GroceryItem[] = [
  { id: "1", name: "Rice", quantity: 2, unit: "kg", addedBy: "2", purchased: false, category: "Grains" },
  { id: "2", name: "Milk", quantity: 3, unit: "liters", addedBy: "2", purchased: false, category: "Dairy" },
  { id: "3", name: "Eggs", quantity: 12, unit: "pcs", addedBy: "1", purchased: true, category: "Dairy" },
  { id: "4", name: "Chicken Breast", quantity: 1, unit: "kg", addedBy: "1", purchased: false, category: "Meat" },
  { id: "5", name: "Broccoli", quantity: 2, unit: "pcs", addedBy: "3", purchased: false, category: "Vegetables" },
  { id: "6", name: "Bread", quantity: 1, unit: "loaf", addedBy: "1", purchased: true, category: "Bakery" },
  { id: "7", name: "Orange Juice", quantity: 2, unit: "liters", addedBy: "4", purchased: false, category: "Beverages" },
  { id: "8", name: "Pasta", quantity: 3, unit: "packs", addedBy: "1", purchased: false, category: "Grains" },
];

const initialBills: Bill[] = [
  { id: "1",  name: "Meralco Electric Bill", amount: 3500.00, dueDate: "2026-03-15", category: "Utilities",     paid: false, recurring: true },
  { id: "2",  name: "Maynilad Water Bill",  amount: 850.00,  dueDate: "2026-03-20", category: "Utilities",     paid: false, recurring: true },
  { id: "3",  name: "PLDT Fiber Internet",  amount: 1299.00, dueDate: "2026-03-12", category: "Services",      paid: false, recurring: true },
  { id: "4",  name: "Netflix",              amount: 549.00,  dueDate: "2026-03-05", category: "Entertainment", paid: true,  recurring: true, paymentMethod: "GCash" },
  { id: "5",  name: "Monthly Rent",         amount: 15000.00,dueDate: "2026-03-01", category: "Housing",       paid: true,  recurring: true, paymentMethod: "Bank Transfer" },
  { id: "6",  name: "Car Insurance",        amount: 8500.00, dueDate: "2026-03-18", category: "Insurance",     paid: false, recurring: true },
  { id: "7",  name: "Globe Mobile Plan",    amount: 899.00,  dueDate: "2026-03-22", category: "Services",      paid: false, recurring: true },
  { id: "8",  name: "Spotify Premium",      amount: 179.00,  dueDate: "2026-03-10", category: "Entertainment", paid: true,  recurring: true, paymentMethod: "Maya" },
  { id: "9",  name: "HOA Monthly Dues",     amount: 3000.00, dueDate: "2026-03-25", category: "Housing",       paid: false, recurring: true },
  { id: "10", name: "LPG Gas Refill",       amount: 1200.00, dueDate: "2026-03-14", category: "Utilities",     paid: false, recurring: false },
  { id: "11", name: "Cable TV (SKY)",       amount: 899.00,  dueDate: "2026-03-28", category: "Entertainment", paid: false, recurring: true },
  { id: "12", name: "Health Insurance",     amount: 2500.00, dueDate: "2026-03-30", category: "Insurance",     paid: false, recurring: true },
];

const initialNotifications: Notification[] = [
  { id: "1", message: "Meralco Electric Bill due in 6 days (₱3,500.00)", type: "warning", timestamp: "2026-03-09T08:00:00", read: false },
  { id: "2", message: "PLDT Internet bill due in 3 days (₱1,299.00)", type: "error",   timestamp: "2026-03-09T08:00:00", read: false },
  { id: "3", message: "Carlos added Rice and Milk to grocery list",    type: "info",    timestamp: "2026-03-09T07:30:00", read: false },
  { id: "4", message: "Sofia completed: Vacuum Living Room",           type: "success", timestamp: "2026-03-08T18:00:00", read: true },
  { id: "5", message: "Monthly Rent paid via Bank Transfer (₱15,000)", type: "success", timestamp: "2026-03-01T10:00:00", read: true },
  { id: "6", message: "Spotify Premium paid via Maya (₱179.00)",       type: "success", timestamp: "2026-03-05T09:00:00", read: true },
];

let nextId = 100;

export function HouseholdProvider({ children }: { children: React.ReactNode }) {
  const [chores, setChores] = useState(initialChores);
  const [groceryItems, setGroceryItems] = useState(initialGroceryItems);
  const [bills, setBills] = useState(initialBills);
  const [notifications, setNotifications] = useState(initialNotifications);

  const toggleChore = useCallback((id: string) => {
    setChores((prev) => prev.map((c) => {
      if (c.id !== id) return c;
      const nowCompleted = !c.completed;
      return {
        ...c,
        completed: nowCompleted,
        completedDate: nowCompleted ? new Date().toISOString().split("T")[0] : undefined,
      };
    }));
  }, []);

  const addChore = useCallback((chore: Omit<Chore, "id">) => {
    setChores((prev) => [...prev, { ...chore, id: String(nextId++) }]);
  }, []);

  const deleteChore = useCallback((id: string) => {
    setChores((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const toggleGroceryItem = useCallback((id: string) => {
    setGroceryItems((prev) => prev.map((i) => (i.id === id ? { ...i, purchased: !i.purchased } : i)));
  }, []);

  const addGroceryItem = useCallback((item: Omit<GroceryItem, "id">) => {
    setGroceryItems((prev) => [...prev, { ...item, id: String(nextId++) }]);
  }, []);

  const deleteGroceryItem = useCallback((id: string) => {
    setGroceryItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const toggleBill = useCallback((id: string) => {
    setBills((prev) => prev.map((b) => (b.id === id ? { ...b, paid: !b.paid } : b)));
  }, []);

  const payBill = useCallback((id: string, method: string) => {
    setBills((prev) => prev.map((b) => (b.id === id ? { ...b, paid: true, paymentMethod: method } : b)));
  }, []);

  const addBill = useCallback((bill: Omit<Bill, "id">) => {
    setBills((prev) => [...prev, { ...bill, id: String(nextId++) }]);
  }, []);

  const deleteBill = useCallback((id: string) => {
    setBills((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  return (
    <HouseholdContext.Provider
      value={{
        members: initialMembers,
        chores,
        groceryItems,
        bills,
        notifications,
        toggleChore,
        addChore,
        deleteChore,
        toggleGroceryItem,
        addGroceryItem,
        deleteGroceryItem,
        toggleBill,
        payBill,
        addBill,
        deleteBill,
        markNotificationRead,
      }}
    >
      {children}
    </HouseholdContext.Provider>
  );
}

export function useHousehold() {
  const ctx = useContext(HouseholdContext);
  if (!ctx) throw new Error("useHousehold must be used within HouseholdProvider");
  return ctx;
}
