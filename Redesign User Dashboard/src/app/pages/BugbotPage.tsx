import { Bug, MessageSquare, Send, Filter, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useState } from "react";

export function BugbotPage() {
  const [message, setMessage] = useState("");

  const bugs = [
    {
      id: 1,
      title: "API rate limiting not working correctly",
      description: "Users are able to exceed the rate limit on the /api/v1/chat endpoint",
      status: "open",
      priority: "high",
      created: "2 hours ago",
      reporter: "swayamramdin866@gmail.com",
      messages: 5,
    },
    {
      id: 2,
      title: "Dashboard charts not loading on mobile",
      description: "The usage trend chart fails to render on mobile devices",
      status: "in_progress",
      priority: "medium",
      created: "1 day ago",
      reporter: "user@example.com",
      messages: 12,
    },
    {
      id: 3,
      title: "Authentication token expiring too quickly",
      description: "Session tokens are expiring after 15 minutes instead of 1 hour",
      status: "resolved",
      priority: "high",
      created: "3 days ago",
      reporter: "admin@sylix.com",
      messages: 8,
    },
    {
      id: 4,
      title: "Export to CSV missing data fields",
      description: "The exported CSV file is missing the timestamp and model name columns",
      status: "open",
      priority: "low",
      created: "5 days ago",
      reporter: "tester@example.com",
      messages: 3,
    },
  ];

  const conversations = [
    {
      id: 1,
      user: "Bugbot AI",
      message: "Hello! I've detected a potential issue with your API rate limiting. Would you like me to investigate?",
      time: "10:30 AM",
      isBot: true,
    },
    {
      id: 2,
      user: "You",
      message: "Yes, please check it out. Users are reporting they can make more requests than allowed.",
      time: "10:32 AM",
      isBot: false,
    },
    {
      id: 3,
      user: "Bugbot AI",
      message: "I've analyzed your rate limiting configuration. The issue appears to be in the middleware where the counter resets prematurely. I can create a fix for you.",
      time: "10:33 AM",
      isBot: true,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-red-50 text-red-700 border-red-200";
      case "in_progress": return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case "resolved": return "bg-green-50 text-green-700 border-green-200";
      default: return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Bugbot</h1>
        <p className="text-gray-600 mt-1">AI-powered bug detection and resolution assistant</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
              <Bug className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Open Bugs</p>
              <p className="text-2xl font-semibold text-gray-900">
                {bugs.filter(b => b.status === "open").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-semibold text-gray-900">
                {bugs.filter(b => b.status === "in_progress").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Resolved</p>
              <p className="text-2xl font-semibold text-gray-900">
                {bugs.filter(b => b.status === "resolved").length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Messages</p>
              <p className="text-2xl font-semibold text-gray-900">
                {bugs.reduce((sum, b) => sum + b.messages, 0)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <Tabs defaultValue="chat" className="space-y-6">
        <TabsList>
          <TabsTrigger value="chat" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Chat with Bugbot
          </TabsTrigger>
          <TabsTrigger value="bugs" className="gap-2">
            <Bug className="w-4 h-4" />
            Bug Reports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chat">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chat Area */}
            <Card className="lg:col-span-2 flex flex-col h-[600px]">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                    <Bug className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Bugbot AI Assistant</h3>
                    <p className="text-xs text-green-600">● Online</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {conversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`flex ${conv.isBot ? "justify-start" : "justify-end"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        conv.isBot
                          ? "bg-gray-100 text-gray-900"
                          : "bg-blue-600 text-white"
                      }`}
                    >
                      <p className="text-sm font-medium mb-1">{conv.user}</p>
                      <p className="text-sm">{conv.message}</p>
                      <p className={`text-xs mt-2 ${conv.isBot ? "text-gray-500" : "text-blue-100"}`}>
                        {conv.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <Input
                    placeholder="Describe the bug or ask for help..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button className="gap-2">
                    <Send className="w-4 h-4" />
                    Send
                  </Button>
                </div>
              </div>
            </Card>

            {/* Suggestions */}
            <Card className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                {[
                  "Check system health",
                  "Analyze error logs",
                  "Review recent deployments",
                  "Test API endpoints",
                  "Generate bug report",
                ].map((action) => (
                  <button
                    key={action}
                    className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-sm"
                  >
                    {action}
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-blue-900 mb-1">AI-Powered Detection</p>
                    <p className="text-xs text-blue-700">
                      Bugbot automatically monitors your application and alerts you to potential issues.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="bugs">
          <div className="flex justify-between items-center mb-6">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
            </div>
            <Button className="gap-2">
              <Bug className="w-4 h-4" />
              Report Bug
            </Button>
          </div>

          <div className="space-y-4">
            {bugs.map((bug) => (
              <Card key={bug.id} className="p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{bug.title}</h3>
                      <Badge className={getPriorityColor(bug.priority)}>
                        {bug.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{bug.description}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Reported by {bug.reporter}</span>
                      <span>•</span>
                      <span>{bug.created}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{bug.messages} messages</span>
                      </div>
                    </div>
                  </div>

                  <Badge variant="outline" className={getStatusColor(bug.status)}>
                    {bug.status.replace("_", " ")}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
