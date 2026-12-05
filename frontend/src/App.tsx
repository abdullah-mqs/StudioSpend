import { createRouter } from "@solidjs/router";
import { Switch, Match, createEffect } from "solid-js";
import { activeTab } from "./store/SidebarState";
import { isAllSalesOpen, setIsAllSalesOpen, isAllExpensesOpen, setIsAllExpensesOpen } from "./store/ModalState";

import Welcome from "./pages/Welcome";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Sales from "./pages/Sales";
import Expenses from "./pages/Expenses";
import Reports from "./pages/Reports";
import Backup from "./pages/Backup";
import Settings from "./pages/Settings";
import AllSalesModal from "./modals/AllSalesModal";
import AllExpensesModal from "./modals/AllExpensesModal";

function MainLayout() {
  createEffect(
    () => null,
    () => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "F2") {
          e.preventDefault();
          setIsAllSalesOpen(true);
        }
        if (e.key === "F3") { // <-- F3 Shortcut
          e.preventDefault();
          setIsAllExpensesOpen(true);
        }
        if (e.key === "Escape") {
          if (isAllSalesOpen()) setIsAllSalesOpen(false);
          if (isAllExpensesOpen()) setIsAllExpensesOpen(false);
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  );

  return (
    <div class="flex h-screen w-full bg-surface text-on-surface relative">
      <Sidebar />
      <main class="flex-1 min-w-0 h-screen overflow-hidden p-6 flex flex-col">
        <Switch>
          <Match when={activeTab() === "dashboard"}><Dashboard /></Match>
          <Match when={activeTab() === "sales"}><Sales /></Match>
          <Match when={activeTab() === "expenses"}><Expenses /></Match>
          <Match when={activeTab() === "reports"}><Reports /></Match>
          <Match when={activeTab() === "backup"}><Backup /></Match>
          <Match when={activeTab() === "settings"}><Settings /></Match>
        </Switch>
      </main>

      {/* Modals */}
      <AllSalesModal />
      <AllExpensesModal /> {/* <-- Render */}
    </div>
  );
}

export default createRouter({
  routes: [
    { path: "/", component: Welcome },
    { path: "/dashboard", component: MainLayout },
  ],
});
