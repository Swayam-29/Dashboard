import { Activity } from "lucide-react";
import { Card } from "../ui/card";
import { Progress } from "../ui/progress";

export function UsageCard() {
  const usage = [
    { model: "Sylix 1.0", requests: 0, limit: "∞", percentage: 0 },
    { model: "Sylix 1.1", requests: 0, limit: "∞", percentage: 0 },
    { model: "Sylix 1.2", requests: 0, limit: "∞", percentage: 0 },
  ];

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-5 h-5 text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-900">Usage</h2>
          </div>
          <p className="text-sm text-gray-600">This month's activity</p>
        </div>
      </div>

      <div className="space-y-6">
        {usage.map((item) => (
          <div key={item.model}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">{item.model}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-gray-900">{item.requests}</span>
                <span className="text-sm text-gray-500">/ {item.limit}</span>
              </div>
            </div>
            <Progress value={item.percentage} className="h-2" />
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-purple-50 rounded-lg border border-purple-100">
        <p className="text-sm text-purple-900 font-medium mb-1">No usage limits</p>
        <p className="text-xs text-purple-700">
          Your admin account has unlimited API requests across all models.
        </p>
      </div>
    </Card>
  );
}
