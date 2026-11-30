import MonthlyHeader from "../components/monthly/MonthlyHeader"
import MonthlyStats from "../components/monthly/MonthlyStats"
import CategoryBreakdown from "../components/monthly/CategoryBreakdown"
import MonthlySummary from "../components/monthly/MonthlySummary"

export default function MonthlyReport() {
  return (
    // Strict Height & Hidden Overflow
    <div class="flex h-full w-full flex-col overflow-hidden gap-4 pb-2">

      {/* 1. Header - 'shrink-0' lagaya taake height fix rahe */}
      <div class="shrink-0">
        <MonthlyHeader />
      </div>

      {/* 2. Top Stats Row - 'shrink-0' lagaya taake cards squeeze na hon */}
      <div class="shrink-0">
        <MonthlyStats />
      </div>

      {/* 3. Bottom Grid - flex-1 min-h-0 aur overflow-hidden taake bachi hui jagah le */}
      <div class="grid flex-1 min-h-0 grid-cols-1 gap-5 lg:grid-cols-12 overflow-hidden">

        {/* Left Side: Category List */}
        <div class="h-full lg:col-span-7 overflow-hidden">
          <CategoryBreakdown />
        </div>

        {/* Right Side: Summary Card */}
        <div class="h-full lg:col-span-5 overflow-hidden">
          <MonthlySummary />
        </div>

      </div>
    </div>
  )
}
