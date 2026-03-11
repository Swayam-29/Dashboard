import { Bot, Plus, Play, Pause, Trash2, Settings, Activity, Clock } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Switch } from "../components/ui/switch";

export function BackgroundAgentsPage() {
  const agents = [
    {
      id: 1,
      name: "Data Sync Agent",
      description: "Synchronizes data from external APIs every hour",
      status: "running",
      lastRun: "5 minutes ago",
      nextRun: "in 55 minutes",
      runs: 1247,
      successRate: 99.2,
    },
    {
      id: 2,
      name: "Analytics Processor",
      description: "Processes and aggregates analytics data",
      status: "running",
      lastRun: "12 minutes ago",
      nextRun: "in 48 minutes",
      runs: 892,
      successRate: 98.8,
    },
    {
      id: 3,
      name: "Report Generator",
      description: "Generates weekly usage reports",
      status: "paused",
      lastRun: "2 days ago",
      nextRun: "paused",
      runs: 52,
      successRate: 100,
    },
    {
      id: 4,
      name: "Cleanup Agent",
      description: "Removes old logs and temporary data",
      status: "running",
      lastRun: "1 hour ago",
      nextRun: "in 23 hours",
      runs: 365,
      successRate: 100,
    },
  ];

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Background Agents</h1>
            <p className="text-gray-600 mt-1">Manage automated tasks and scheduled jobs</p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Create Agent
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Bot className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Agents</p>
              <p className="text-2xl font-semibold text-gray-900">{agents.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Running</p>
              <p className="text-2xl font-semibold text-gray-900">
                {agents.filter(a => a.status === "running").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Pause className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Paused</p>
              <p className="text-2xl font-semibold text-gray-900">
                {agents.filter(a => a.status === "paused").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Runs</p>
              <p className="text-2xl font-semibold text-gray-900">
                {agents.reduce((sum, a) => sum + a.runs, 0)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Agents List */}
      <div className="space-y-4">
        {agents.map((agent) => (
          <Card key={agent.id} className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-12 h-12 ${
                  agent.status === "running" ? "bg-green-50" : "bg-gray-50"
                } rounded-lg flex items-center justify-center`}>
                  <Bot className={`w-6 h-6 ${
                    agent.status === "running" ? "text-green-600" : "text-gray-400"
                  }`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
                    <Badge variant={agent.status === "running" ? "default" : "secondary"}>
                      {agent.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{agent.description}</p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Last Run</p>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        <p className="text-sm font-medium text-gray-900">{agent.lastRun}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 mb-1">Next Run</p>
                      <p className="text-sm font-medium text-gray-900">{agent.nextRun}</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 mb-1">Total Runs</p>
                      <p className="text-sm font-medium text-gray-900">{agent.runs.toLocaleString()}</p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500 mb-1">Success Rate</p>
                      <p className="text-sm font-medium text-green-600">{agent.successRate}%</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                <Switch defaultChecked={agent.status === "running"} />
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Trash2 className="w-4 h-4 text-red-600" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {agents.length === 0 && (
        <Card className="p-12">
          <div className="text-center">
            <Bot className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No agents yet</h3>
            <p className="text-sm text-gray-600 mb-6">Create your first background agent to automate tasks</p>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Agent
            </Button>
          </div>
        </Card>
      )}
    </>
  );
}
