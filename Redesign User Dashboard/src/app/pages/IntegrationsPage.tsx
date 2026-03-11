import { Search, Check, ExternalLink, Zap } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { useState } from "react";

export function IntegrationsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const integrations = [
    {
      name: "Slack",
      description: "Send notifications and alerts to your Slack workspace",
      category: "Communication",
      connected: true,
      logo: "💬",
      color: "bg-purple-100",
    },
    {
      name: "GitHub",
      description: "Connect your repositories and track code changes",
      category: "Development",
      connected: true,
      logo: "🐙",
      color: "bg-gray-100",
    },
    {
      name: "Discord",
      description: "Get updates and alerts in your Discord server",
      category: "Communication",
      connected: false,
      logo: "🎮",
      color: "bg-indigo-100",
    },
    {
      name: "Zapier",
      description: "Automate workflows with 5,000+ apps",
      category: "Automation",
      connected: true,
      logo: "⚡",
      color: "bg-orange-100",
    },
    {
      name: "Webhooks",
      description: "Send real-time data to your custom endpoints",
      category: "Development",
      connected: false,
      logo: "🔗",
      color: "bg-blue-100",
    },
    {
      name: "Google Sheets",
      description: "Export data and analytics to Google Sheets",
      category: "Productivity",
      connected: false,
      logo: "📊",
      color: "bg-green-100",
    },
    {
      name: "Notion",
      description: "Sync data with your Notion workspace",
      category: "Productivity",
      connected: false,
      logo: "📝",
      color: "bg-gray-100",
    },
    {
      name: "Airtable",
      description: "Connect your Airtable bases for data management",
      category: "Productivity",
      connected: false,
      logo: "🗂️",
      color: "bg-yellow-100",
    },
  ];

  const filteredIntegrations = integrations.filter((integration) =>
    integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    integration.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const connectedCount = integrations.filter(i => i.connected).length;

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Integrations</h1>
        <p className="text-gray-600 mt-1">Connect Sylix with your favorite tools and services</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Connected</p>
              <p className="text-2xl font-semibold text-gray-900">{connectedCount}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <ExternalLink className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Available</p>
              <p className="text-2xl font-semibold text-gray-900">{integrations.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <Check className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-semibold text-gray-900">{connectedCount}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Card className="p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search integrations..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </Card>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map((integration) => (
          <Card key={integration.name} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 ${integration.color} rounded-lg flex items-center justify-center text-2xl`}>
                {integration.logo}
              </div>
              {integration.connected && (
                <Badge className="bg-green-50 text-green-700 border-green-200">
                  Connected
                </Badge>
              )}
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-2">{integration.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{integration.description}</p>
            
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary" className="text-xs">
                {integration.category}
              </Badge>
            </div>

            {integration.connected ? (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Configure
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Disconnect
                </Button>
              </div>
            ) : (
              <Button size="sm" className="w-full">
                Connect
              </Button>
            )}
          </Card>
        ))}
      </div>

      {filteredIntegrations.length === 0 && (
        <Card className="p-12">
          <div className="text-center">
            <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No integrations found</h3>
            <p className="text-sm text-gray-600">Try searching with different keywords</p>
          </div>
        </Card>
      )}
    </>
  );
}
