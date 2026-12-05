import { createSignal } from "solid-js";

export const expenseCategories = [
  { id: 1, name: "Rent" },
  { id: 2, name: "Electricity" },
  { id: 3, name: "Camera Gear" },
  { id: 4, name: "Printing" },
  { id: 5, name: "Paper & Ink" },
  { id: 6, name: "Staff" },
  { id: 7, name: "Transport" },
  { id: 8, name: "Food & Tea" },
  { id: 9, name: "Other" },
];

export type PaymentMethod = "cash" | "jazzcash" | "easypaisa" | "bank";

export interface Expense {
  id: string; // UI ke liye string (EXP-1001)
  title: string;
  category_id: number;
  amount: number;
  description: string;
  comment: string;
  payment_method: PaymentMethod;
  spent_on: string;
  created_at: string;
  updated_at: string;
  time: string; // Table mein dikhane ke liye
}

export const [expenses, setExpenses] = createSignal<Expense[]>([
  {
    id: "EXP-1001",
    title: "Epson L805 Ink",
    category_id: 5,
    amount: 2200,
    description: "Cyan & Magenta Ink Bottles",
    comment: "Bought from Hafeez Center",
    payment_method: "cash",
    spent_on: new Date().toISOString().split("T")[0],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    time: "03:40 PM",
  }
]);

export const [tempExpenses, setTempExpenses] = createSignal<Expense[]>([]);
