import { Switch, Match } from "solid-js"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import Dashboard from "./pages/Dashboard"
import Expenses from "./pages/Expenses"
import MonthlyReport from "./pages/MonthlyReport"
import Settings from "./pages/Settings"
import Backup from "./pages/Backup"
import { activePage } from "./store/navigation"

// Imports mein add karein:
import AddExpenseModal from "./modals/AddExpenseModal"
import EditExpenseModal from "./modals/EditExpenseModal"
import DeleteConfirmModal from "./modals/DeleteConfirmModal"


export default function App() {
  return (
    <div class="flex h-screen w-screen overflow-hidden bg-background text-text">
      <Sidebar />

      <div class="flex flex-col flex-1 h-full overflow-hidden">
        <Header />

        <AddExpenseModal />
        <EditExpenseModal />
        <DeleteConfirmModal />


        <main class="flex-1 overflow-y-auto p-6">
          <Switch>
            <Match when={activePage() === "dashboard"}>
              <Dashboard />
            </Match>
            <Match when={activePage() === "expenses"}>
              <Expenses />
            </Match>
            <Match when={activePage() === "monthly"}>
              <MonthlyReport />
            </Match>
            {/* Naye Pages */}
            <Match when={activePage() === "settings"}>
              <Settings />
            </Match>
            <Match when={activePage() === "backup"}>
              <Backup />
            </Match>
          </Switch>
        </main>
      </div>
    </div>
  )
}
