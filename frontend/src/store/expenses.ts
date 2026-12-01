import { createSignal, createMemo } from "solid-js"
import { createStore } from "solid-js"

export type Expense = {
  id: number
  date: string
  time: string
  title: string
  subtitle: string
  category: string
  payment: string
  amount: number
}

// --- Dashboard wala purana data - Wapas laga diya ---
export const stats = {
  today: 2450,
  week: 18300,
  month: 74500,
}

export const weeklyData = [
  { day: "Mon", amount: 1200, height: "28%" },
  { day: "Tue", amount: 2100, height: "44%" },
  { day: "Wed", amount: 3800, height: "68%" },
  { day: "Thu", amount: 3000, height: "56%" },
  { day: "Fri", amount: 6200, height: "94%" },
  { day: "Sat", amount: 2400, height: "48%" },
  { day: "Sun", amount: 1800, height: "36%" },
]

// --- Expenses page ka state ---
export const [search, setSearch] = createSignal("")
export const [activeCategory, setActiveCategory] = createSignal("All")

export const categories = ["All", "Print Media", "Album Making", "Rent", "Bijli / Power", "Staff", "Refreshments"]

export const [expenses, setExpenses] = createStore<Expense[]>([
  { id: 1, date: "Nov 24, 2024", time: "03:45 PM", title: "Kodak Glossy Photo Paper 8x12", subtitle: "2 Rolls • Lucky Chemical Store", category: "Print Media", payment: "Bank Transfer (HBL)", amount: 18500 },
  { id: 2, date: "Nov 22, 2024", time: "06:12 PM", title: "Fuji Crystal Album Sheets", subtitle: "Wedding Album batch #412", category: "Album Making", payment: "Cash Drawer", amount: 14300 },
  { id: 3, date: "Nov 19, 2024", time: "01:10 PM", title: "Generator Petrol Fueling", subtitle: "22 Liters • PSO Pump", category: "Bijli / Power", payment: "Cash", amount: 6200 },
  { id: 4, date: "Nov 10, 2024", time: "11:00 AM", title: "Studio Monthly Rent", subtitle: "Shop #4 & #5 • Voucher #88", category: "Rent", payment: "Bank Transfer", amount: 22000 },
  { id: 5, date: "Nov 08, 2024", time: "02:30 PM", title: "WAPDA Electricity Bill", subtitle: "Meter ID: 08-3291-0012", category: "Bijli / Power", payment: "Online Transfer", amount: 8700 },
  { id: 6, date: "Nov 07, 2024", time: "07:20 PM", title: "Chai, Biscuits & Khokha", subtitle: "Customer reception + staff snacks", category: "Refreshments", payment: "Cash", amount: 1800 },
  { id: 7, date: "Nov 04, 2024", time: "10:15 PM", title: "Light Boy & Assistant Wage", subtitle: "Outdoor Barat Event - Salman", category: "Staff", payment: "Cash", amount: 3000 },
])

export const filteredExpenses = createMemo(() => {
  const q = search().toLowerCase()
  return expenses.filter(e => {
    const matchCat = activeCategory() === "All" || e.category === activeCategory()
    const matchSearch = e.title.toLowerCase().includes(q) || e.subtitle.toLowerCase().includes(q)
    return matchCat && matchSearch
  })
})

export const totalSpent = createMemo(() => filteredExpenses().reduce((s, e) => s + e.amount, 0))

export function addExpense(title: string, category: string, payment: string, amount: number) {
  const now = new Date();

  const newExpense: Expense = {
    id: now.getTime(),
    date: now.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" }),
    time: now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
    title,
    subtitle: "Quick entry",
    category,
    payment,
    amount
  };

  setExpenses((prevExpenses) => [...prevExpenses, newExpense]);

}

export function updateExpense(updatedExpense: Expense) {
  setExpenses((prevExpenses) =>
    prevExpenses.map((e) => e.id === updatedExpense.id ? updatedExpense : e)
  )
}


export function deleteExpense(id: number) {
  setExpenses((prevExpenses) =>
    prevExpenses.filter((e) => e.id !== id)
  )
}
