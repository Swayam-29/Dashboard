import { TrendingUp, Activity, Database, Calendar } from "lucide-react";
import { Card } from "../ui/card";
import { useAuth } from "../../contexts/AuthContext";

export function StatsOverview() {
  const { user } = useAuth();

  const now = new Date();
  const timeString = `${now.getMonth() + 1}/${now.getDate()}:${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

  const stats = [
    {
      label: "Total Requests",
      value: user?.apiRequests.toLocaleString() || "0",
      subtext: user?.apiLimit ? `${user.apiLimit.toLocaleString()} limit` : "Unlimited",
      icon: Activity,
      trend: "+12%",
      trendUp: true,
    },
    {
      label: "Active Models",
      value: "3",
      subtext: "Available in your plan",
      icon: Database,
      trend: null,
      trendUp: null,
    },
    {
      label: "Last Updated",
      value: timeString,
      subtext: "Real-time sync enabled",
      icon: Calendar,
      trend: null,
      trendUp: null,
    },
    {
      label: "Usage Trend",
      value: "+12%",
      subtext: "Last 7 days activity",
      icon: TrendingUp,
      trend: "↑ 3.2%",
      trendUp: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-semibold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-xs text-gray-500">{stat.subtext}</p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <stat.icon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          {stat.trend && (
            <div className="mt-4 flex items-center gap-1">
              <span
                className={`text-sm font-medium ${
                  stat.trendUp ? "text-green-600" : "text-red-600"
                }`}
              >
                {stat.trend}
              </span>
              <span className="text-xs text-gray-500">vs last month</span>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}