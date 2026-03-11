import { CreditCard, CheckCircle2 } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

export function BillingCard() {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900">Billing</h2>
          </div>
          <p className="text-sm text-gray-600">Payment details</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Period</p>
            <p className="text-sm font-semibold text-gray-900">FREE</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Amount</p>
            <p className="text-sm font-semibold text-gray-900">$0</p>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Last Reset</p>
            <p className="text-sm font-medium text-gray-900">02/03/2026</p>
          </div>
        </div>

        <Separator />

        <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-100">
          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-green-900 mb-1">Auto-Renews</p>
            <p className="text-xs text-green-700">ENABLED</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button variant="outline" size="sm">
          View History
        </Button>
        <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600">
          Manage
        </Button>
      </div>
    </Card>
  );
}
