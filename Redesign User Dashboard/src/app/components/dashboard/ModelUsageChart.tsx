import { BarChart3 } from "lucide-react";
import { Card } from "../ui/card";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function ModelUsageChart() {
  const data = [
    { model: "Sylix 1.0", requests: 120 },
    { model: "Sylix 1.1", requests: 95 },
    { model: "Sylix 1.2", requests: 85 },
  ];

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-900">Model Usage</h2>
          </div>
          <p className="text-sm text-gray-600">Requests by model</p>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="model" 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Bar 
              dataKey="requests" 
              fill="#9333ea" 
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {data.map((item) => (
          <div key={item.model} className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">{item.model}</p>
            <p className="text-lg font-semibold text-gray-900">{item.requests}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
