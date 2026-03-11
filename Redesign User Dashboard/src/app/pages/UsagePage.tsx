import { Activity, Download, Calendar, TrendingUp } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, LineChart, Line } from "recharts";

export function UsagePage() {
  const dailyData = [
    { date: "Mar 1", sylix10: 45, sylix11: 32, sylix12: 28 },
    { date: "Mar 2", sylix10: 52, sylix11: 38, sylix12: 31 },
    { date: "Mar 3", sylix10: 61, sylix11: 42, sylix12: 35 },
    { date: "Mar 4", sylix10: 58, sylix11: 45, sylix12: 38 },
    { date: "Mar 5", sylix10: 70, sylix11: 51, sylix12: 42 },
    { date: "Mar 6", sylix10: 55, sylix11: 48, sylix12: 39 },
    { date: "Mar 7", sylix10: 48, sylix11: 44, sylix12: 36 },
  ];

  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}:00`,
    requests: Math.floor(Math.random() * 100) + 20,
  }));

  const modelUsage = [
    { model: "Sylix 1.0", requests: 2847, limit: "∞", percentage: 0, color: "#3b82f6" },
    { model: "Sylix 1.1", requests: 1923, limit: "∞", percentage: 0, color: "#8b5cf6" },
    { model: "Sylix 1.2", requests: 1456, limit: "∞", percentage: 0, color: "#ec4899" },
  ];

  const recentRequests = [
    { id: 1, model: "Sylix 1.0", endpoint: "/v1/chat/completions", status: "success", time: "2 mins ago", duration: "234ms" },
    { id: 2, model: "Sylix 1.1", endpoint: "/v1/embeddings", status: "success", time: "5 mins ago", duration: "156ms" },
    { id: 3, model: "Sylix 1.2", endpoint: "/v1/chat/completions", status: "success", time: "8 mins ago", duration: "312ms" },
    { id: 4, model: "Sylix 1.0", endpoint: "/v1/completions", status: "error", time: "12 mins ago", duration: "89ms" },
    { id: 5, model: "Sylix 1.1", endpoint: "/v1/chat/completions", status: "success", time: "15 mins ago", duration: "267ms" },
  ];

  const totalRequests = modelUsage.reduce((sum, m) => sum + m.requests, 0);

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Usage</h1>
            <p className="text-gray-600 mt-1">Monitor your API usage and performance</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              Last 30 Days
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Requests</p>
              <p className="text-2xl font-semibold text-gray-900">{totalRequests.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs text-green-600 font-medium">↑ 12.5% vs last month</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Response</p>
              <p className="text-2xl font-semibold text-gray-900">234ms</p>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs text-green-600 font-medium">↓ 15ms faster</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Success Rate</p>
              <p className="text-2xl font-semibold text-gray-900">99.7%</p>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs text-green-600 font-medium">↑ 0.3% improvement</p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Models</p>
              <p className="text-2xl font-semibold text-gray-900">{modelUsage.length}</p>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs text-gray-600">All models available</p>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Daily Usage Trend */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Daily Usage</h2>
            <p className="text-sm text-gray-600">Requests per model over time</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyData}>
                <defs>
                  <linearGradient id="colorSylix10" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorSylix11" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorSylix12" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="sylix10" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorSylix10)" />
                <Area type="monotone" dataKey="sylix11" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorSylix11)" />
                <Area type="monotone" dataKey="sylix12" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorSylix12)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Hourly Distribution */}
        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">Hourly Distribution</h2>
            <p className="text-sm text-gray-600">Requests by hour (last 24h)</p>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" stroke="#9ca3af" style={{ fontSize: '10px' }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="requests" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Model Usage */}
      <Card className="p-6 mb-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Model Usage</h2>
          <p className="text-sm text-gray-600">Requests per model this month</p>
        </div>

        <div className="space-y-6">
          {modelUsage.map((model) => (
            <div key={model.model}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: model.color }} />
                  <span className="text-sm font-medium text-gray-900">{model.model}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-900">{model.requests.toLocaleString()}</span>
                  <span className="text-sm text-gray-500">/ {model.limit}</span>
                </div>
              </div>
              <Progress value={model.percentage} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Requests */}
      <Card className="p-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Recent Requests</h2>
          <p className="text-sm text-gray-600">Latest API calls</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Model</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Endpoint</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Duration</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests.map((request) => (
                <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-gray-900">{request.model}</td>
                  <td className="py-3 px-4 text-sm text-gray-600 font-mono text-xs">{request.endpoint}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      request.status === "success" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-red-100 text-red-800"
                    }`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">{request.duration}</td>
                  <td className="py-3 px-4 text-sm text-gray-500">{request.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
