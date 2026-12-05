import { createSignal } from "solid-js";
import type { CompletedSale } from "./SalesState";
import type { Expense } from "./ExpensesState"; // Import Expense

export const [isAllSalesOpen, setIsAllSalesOpen] = createSignal(false);
export const [selectedSale, setSelectedSale] = createSignal<CompletedSale | null>(null);

export const [isAllExpensesOpen, setIsAllExpensesOpen] = createSignal(false);
export const [selectedExpense, setSelectedExpense] = createSignal<Expense | null>(null); // Naya State
