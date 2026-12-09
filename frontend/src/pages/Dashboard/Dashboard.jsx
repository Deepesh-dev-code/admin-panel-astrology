import { dashboardData } from "./data/dashboardData";
import WelcomeSection from "./components/WelcomeSection";
import StatsCards from "./components/StatsCards";
import RevenueChart from "./components/RevenueChart";
import PendingApprovals from "./components/PendingApprovals";
import RecentBookings from "./components/RecentBookings";
import EcosystemChannels from "./components/EcosystemChannels";
import RecentOrders from "./components/RecentOrders";

function Dashboard() {
  return (
    <main className="flex min-h-[calc(100vh-61px)] flex-col gap-[18px] bg-[#f8f6f2] px-[26px] pt-[25px] pb-[34px] min-[1500px]:gap-5 min-[1500px]:px-8 min-[1500px]:pt-[30px] min-[1500px]:pb-[42px] max-[1100px]:px-[18px] max-[820px]:min-h-[calc(100vh-54px)] max-[820px]:px-[17px] max-[820px]:pt-[21px] max-[820px]:pb-[30px] max-[560px]:gap-[13px] max-[560px]:px-3 max-[560px]:pt-[18px] max-[560px]:pb-6">
      {/* Dashboard heading and platform summary cards. */}
      <WelcomeSection date={dashboardData.date} />
      <StatsCards stats={dashboardData.stats} />
      {/* Activity chart and approval queue. */}
      <div className="grid grid-cols-[minmax(0,2.03fr)_minmax(270px,.97fr)] items-stretch gap-4 max-[1100px]:grid-cols-[minmax(0,1.7fr)_minmax(250px,1fr)] max-[1100px]:gap-3 max-[820px]:grid-cols-[minmax(0,1fr)]">
        <RevenueChart revenue={dashboardData.revenue} />
        <PendingApprovals approvals={dashboardData.approvals} />
      </div>
      {/* Booking, order, and ecosystem summaries. */}
      <div className="grid grid-cols-[minmax(0,2.03fr)_minmax(270px,.97fr)] items-start gap-4 max-[1100px]:grid-cols-[minmax(0,1.7fr)_minmax(250px,1fr)] max-[1100px]:gap-3 max-[820px]:grid-cols-[minmax(0,1fr)]">
        <div className="grid gap-4 max-[820px]:row-start-2">
          <RecentBookings bookings={dashboardData.bookings} />
          <RecentOrders orders={dashboardData.orders} />
        </div>
        <EcosystemChannels channels={dashboardData.channels} />
      </div>
    </main>
  );
}

export default Dashboard;
