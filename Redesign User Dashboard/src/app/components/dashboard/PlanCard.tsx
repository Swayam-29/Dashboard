import { CheckCircle2, Crown, Zap, Star } from "lucide-react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useAuth } from "../../contexts/AuthContext";

export function PlanCard() {
  const { user } = useAuth();

  const planConfig = {
    free: {
      name: "Free",
      icon: Zap,
      iconColor: "text-blue-500",
      features: ["10,000 requests/month", "Basic models", "Community support", "Standard rate limits"],
    },
    pro: {
      name: "Pro",
      icon: Star,
      iconColor: "text-purple-500",
      features: ["100,000 requests/month", "All models", "Priority support", "Higher rate limits", "Advanced analytics"],
    },
    enterprise: {
      name: "Enterprise",
      icon: Crown,
      iconColor: "text-yellow-500",
      features: ["Unlimited requests", "All models", "24/7 premium support", "No rate limits", "Custom integrations"],
    },
  };

  const config = planConfig[user?.plan || "free"];
  const Icon = config.icon;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric" });
  };

  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Icon className={`w-5 h-5 ${config.iconColor}`} />
            <h2 className="text-xl font-semibold text-gray-900">{config.name}</h2>
          </div>
          <p className="text-sm text-gray-600">
            {user?.plan === "free" ? "Free Plan" : user?.plan === "pro" ? "$49/month" : "Custom Pricing"}
          </p>
        </div>
        <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200">
          ACTIVE
        </Badge>
      </div>

      <div className="space-y-3 mb-6">
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider">Features</h3>
        {config.features.map((feature) => (
          <div key={feature} className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">{feature}</span>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500 mb-1">Member since</p>
        <p className="text-sm font-medium text-gray-900">{user?.createdAt ? formatDate(user.createdAt) : "N/A"}</p>
        <p className="text-xs text-gray-500 mt-3">
          {user?.apiLimit ? `${user.apiLimit.toLocaleString()} requests/month` : "Unlimited access"}
        </p>
      </div>

      {user?.plan !== "enterprise" && (
        <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600">
          Upgrade Plan
        </Button>
      )}
      {user?.plan === "enterprise" && (
        <Button className="w-full mt-6" variant="outline">
          Manage Plan
        </Button>
      )}
    </Card>
  );
}