import { LayoutDashboard, Settings, Puzzle, Database, BarChart3, CreditCard, HelpCircle, MessageCircle, ChevronLeft } from "lucide-react";
import { cn } from "../ui/utils";
import logoImage from "figma:asset/95f57a5eff00fa08b6039cdcf8cca53994709a23.png";
import { Link, useLocation } from "react-router";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const location = useLocation();
  
  const navigation = [
    { name: "Overview", icon: LayoutDashboard, path: "/" },
    { name: "Settings", icon: Settings, path: "/settings" },
    { name: "Integrations", icon: Puzzle, path: "/integrations" },
    { name: "Background Agents", icon: Database, path: "/background-agents" },
    { name: "Bugbot", icon: MessageCircle, path: "/bugbot" },
    { name: "Usage", icon: BarChart3, path: "/usage" },
    { name: "Billing & Invoices", icon: CreditCard, path: "/billing" },
    { name: "Help", icon: HelpCircle, path: "/help" },
  ];

  return (
    <aside
      className={cn(
        "bg-white border-r border-gray-200 transition-all duration-300 flex flex-col",
        isOpen ? "w-64" : "w-20"
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-6 border-b border-gray-200">
        {isOpen && (
          <div className="flex items-center gap-2">
            <img src={logoImage} alt="Sylix Logo" className="w-8 h-8" />
            <span className="font-semibold text-gray-900">Sylix</span>
          </div>
        )}
        {!isOpen && (
          <img src={logoImage} alt="Sylix Logo" className="w-8 h-8 mx-auto" />
        )}
        {isOpen && (
          <button
            onClick={onToggle}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon
                className={cn(
                  "w-5 h-5 flex-shrink-0",
                  isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"
                )}
              />
              {isOpen && <span className="text-sm font-medium">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Collapse Button (when closed) */}
      {!isOpen && (
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={onToggle}
            className="w-full flex items-center justify-center p-2.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all"
          >
            <ChevronLeft className="w-5 h-5 rotate-180" />
          </button>
        </div>
      )}
    </aside>
  );
}