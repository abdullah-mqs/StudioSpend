import DashboardHeader from "../components/dashboard/DashboardHeader";
import DashboardStats from "../components/dashboard/DashboardStats";
import RecentActivityTable from "../components/dashboard/RecentActivityTable";

export default function Dashboard() {
  return (
    <div class="flex flex-col gap-6 h-full overflow-hidden">
      <DashboardHeader />
      <DashboardStats />
      <RecentActivityTable />
    </div>
  );
}
