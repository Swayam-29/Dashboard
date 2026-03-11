import { Zap, Check } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

export function ModelAccessCard() {
  const models = [
    { name: "Sylix 1.0", access: "6/MONTH", available: true },
    { name: "Sylix 1.1", access: "6/MONTH", available: true },
    { name: "Sylix 1.2", access: "6/MONTH", available: true },
    { name: "Sylix Pro", access: "Coming Soon", available: false },
  ];

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-semibold text-gray-900">Model Access</h2>
          </div>
          <p className="text-sm text-gray-600">Your available Sylix models</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {models.map((model) => (
          <div
            key={model.name}
            className={`p-4 rounded-lg border-2 transition-all ${
              model.available
                ? "border-blue-100 bg-blue-50/50 hover:border-blue-200"
                : "border-gray-100 bg-gray-50/50"
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                {model.available && (
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
                {!model.available && (
                  <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">•</span>
                  </div>
                )}
                <h3 className="font-semibold text-gray-900">{model.name}</h3>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Badge
                variant={model.available ? "default" : "secondary"}
                className={model.available ? "bg-blue-600" : ""}
              >
                {model.access}
              </Badge>
              {model.available && (
                <span className="text-xs text-green-600 font-medium">Active</span>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-gray-900 mb-1">Unlimited Model Access</h4>
            <p className="text-xs text-gray-600">
              You have full access to all available models with no rate limits on your admin account.
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
