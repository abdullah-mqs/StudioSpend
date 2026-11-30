import ExpensesHeader from "../components/expenses/ExpensesHeader"
import ExpensesFilters from "../components/expenses/ExpensesFilters"
import ExpensesTable from "../components/expenses/ExpensesTable"

export default function Expenses() {
  return (
    // 1. Page ko strict height di, overflow hidden kiya taake bahar scrollbar na aaye
    <div class="flex h-full w-full flex-col overflow-hidden gap-4 pb-2">

      {/* 2. Header aur Filters ko 'shrink-0' diya taake choti screens par yeh dabay (squeeze) na jayein */}
      <div class="shrink-0">
        <ExpensesHeader />
      </div>

      <div class="shrink-0">
        <ExpensesFilters />
      </div>

      {/* 3. Table ka wrapper: min-h-0 aur flex-1 taake bachi hui poori jagah le, aur overflow-hidden taake table bahar na nikle */}
      <div class="min-h-0 flex-1 flex flex-col w-full overflow-hidden">
        <ExpensesTable />
      </div>

    </div>
  )
}
