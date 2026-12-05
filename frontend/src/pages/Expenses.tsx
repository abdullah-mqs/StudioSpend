import ExpensesHeader from "../components/expenses/ExpensesHeader";
import NewExpenseEntry from "../components/expenses/NewExpenseEntry";
import CurrentExpenses from "../components/expenses/CurrentExpenses";

export default function Expenses() {
  return (
    <div class="flex flex-col gap-6 h-full overflow-hidden">
      <ExpensesHeader />
      <NewExpenseEntry />
      <CurrentExpenses />
    </div>
  );
}
