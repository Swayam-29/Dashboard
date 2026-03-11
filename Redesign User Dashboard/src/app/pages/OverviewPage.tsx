import { StatsOverview } from "../components/dashboard/StatsOverview";
import { PlanCard } from "../components/dashboard/PlanCard";
import { ModelAccessCard } from "../components/dashboard/ModelAccessCard";
import { UsageTrendChart } from "../components/dashboard/UsageTrendChart";
import { ModelUsageChart } from "../components/dashboard/ModelUsageChart";
import { UsageCard } from "../components/dashboard/UsageCard";
import { BillingCard } from "../components/dashboard/BillingCard";

export function OverviewPage() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Overview</h1>
        <p className="text-gray-600 mt-1">Track your plan, usage and account status</p>
      </div>

      <StatsOverview />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <PlanCard />
        <div className="lg:col-span-2">
          <ModelAccessCard />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <UsageTrendChart />
        <ModelUsageChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <UsageCard />
        <BillingCard />
      </div>
    </>
  );
}
