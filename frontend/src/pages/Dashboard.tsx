import DashboardHeader from "../components/dashboard/DashboardHeader"
import RecentExpenses from "../components/dashboard/RecentExpenses"
import StatsCards from "../components/dashboard/StatsCards"
import WeeklyChart from "../components/dashboard/WeeklyChart"

export default function Dashboard() {
  return (
    // Strict Height (h-full) wapas lagaya
    <div class="flex flex-col h-full gap-6 pb-2 overflow-hidden">
      <DashboardHeader />
      <StatsCards />

      {/* Grid ko flex-1 aur min-h-0 diya taake bachi hui jagah le */}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Components ko h-full diya */}
        <div class="h-full overflow-hidden">
          <WeeklyChart />
        </div>
        <div class="h-full overflow-hidden">
          <RecentExpenses />
        </div>
      </div>
    </div>
  )
}
