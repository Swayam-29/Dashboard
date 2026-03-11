import { CreditCard, Download, FileText, Calendar, DollarSign, TrendingUp } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";

export function BillingPage() {
  const invoices = [
    {
      id: "INV-2026-003",
      date: "March 1, 2026",
      amount: "$0.00",
      status: "paid",
      period: "March 2026",
    },
    {
      id: "INV-2026-002",
      date: "February 1, 2026",
      amount: "$0.00",
      status: "paid",
      period: "February 2026",
    },
    {
      id: "INV-2026-001",
      date: "January 1, 2026",
      amount: "$0.00",
      status: "paid",
      period: "January 2026",
    },
  ];

  const usageBreakdown = [
    { model: "Sylix 1.0", requests: 2847, cost: "$0.00" },
    { model: "Sylix 1.1", requests: 1923, cost: "$0.00" },
    { model: "Sylix 1.2", requests: 1456, cost: "$0.00" },
  ];

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">Billing & Invoices</h1>
            <p className="text-gray-600 mt-1">Manage your billing information and view invoices</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download All
          </Button>
        </div>
      </div>

      {/* Current Plan */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Current Plan</h2>
              <p className="text-sm text-gray-600">Admin Free Plan</p>
            </div>
            <Badge className="bg-green-50 text-green-700 border-green-200">
              ACTIVE
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Monthly Cost</p>
              <p className="text-3xl font-semibold text-gray-900">$0.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Next Billing Date</p>
              <p className="text-lg font-semibold text-gray-900">April 1, 2026</p>
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-gray-900">Plan Features</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                Unlimited API requests
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                Access to all models
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                Priority support
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                Advanced analytics
              </li>
            </ul>
          </div>

          <div className="flex gap-3 mt-6">
            <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600">
              Upgrade Plan
            </Button>
            <Button variant="outline" className="flex-1">
              Change Plan
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Payment Method</h2>
          
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">•••• •••• •••• 4242</p>
                <p className="text-xs text-gray-500">Expires 12/2027</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-xs">
              Default
            </Badge>
          </div>

          <Button variant="outline" size="sm" className="w-full mb-4">
            Update Payment Method
          </Button>

          <Separator className="mb-4" />

          <div>
            <p className="text-sm text-gray-600 mb-2">Billing Email</p>
            <p className="text-sm font-medium text-gray-900 mb-4">swayamramdin866@gmail.com</p>
            <Button variant="outline" size="sm" className="w-full">
              Update Email
            </Button>
          </div>
        </Card>
      </div>

      {/* Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">This Month</p>
              <p className="text-2xl font-semibold text-gray-900">$0.00</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Last Month</p>
              <p className="text-2xl font-semibold text-gray-900">$0.00</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">YTD Total</p>
              <p className="text-2xl font-semibold text-gray-900">$0.00</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Invoices</p>
              <p className="text-2xl font-semibold text-gray-900">{invoices.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Usage Breakdown */}
      <Card className="p-6 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Current Month Usage</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Model</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Requests</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Cost</th>
              </tr>
            </thead>
            <tbody>
              {usageBreakdown.map((item) => (
                <tr key={item.model} className="border-b border-gray-100">
                  <td className="py-4 px-4 text-sm font-medium text-gray-900">{item.model}</td>
                  <td className="py-4 px-4 text-sm text-gray-600 text-right">{item.requests.toLocaleString()}</td>
                  <td className="py-4 px-4 text-sm font-semibold text-gray-900 text-right">{item.cost}</td>
                </tr>
              ))}
              <tr className="bg-gray-50">
                <td className="py-4 px-4 text-sm font-semibold text-gray-900">Total</td>
                <td className="py-4 px-4 text-sm font-semibold text-gray-900 text-right">
                  {usageBreakdown.reduce((sum, item) => sum + item.requests, 0).toLocaleString()}
                </td>
                <td className="py-4 px-4 text-sm font-semibold text-gray-900 text-right">$0.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Invoice History */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Invoice History</h2>
          <Button variant="outline" size="sm" className="gap-2">
            <Calendar className="w-4 h-4" />
            Filter
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Invoice ID</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Period</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 text-sm font-medium text-gray-900">{invoice.id}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{invoice.date}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{invoice.period}</td>
                  <td className="py-4 px-4 text-sm font-semibold text-gray-900">{invoice.amount}</td>
                  <td className="py-4 px-4">
                    <Badge className="bg-green-50 text-green-700 border-green-200">
                      {invoice.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <Button variant="ghost" size="sm" className="gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
