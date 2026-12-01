import { createSignal } from "solid-js"
import type { Expense } from "./expenses"

// ==========================================
// 1. Add Expense Modal State
// ==========================================
export const [isAddModalOpen, setIsAddModalOpen] = createSignal(false)

// ==========================================
// 2. Edit Expense Modal State
// ==========================================
export const [isEditModalOpen, setIsEditModalOpen] = createSignal(false)
export const [expenseToEdit, setExpenseToEdit] = createSignal<Expense | null>(null)

// ==========================================
// 3. Delete Expense Modal State
// ==========================================
export const [isDeleteModalOpen, setIsDeleteModalOpen] = createSignal(false)
export const [expenseToDelete, setExpenseToDelete] = createSignal<Expense | null>(null)
