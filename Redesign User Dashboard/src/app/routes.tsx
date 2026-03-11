import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { OverviewPage } from "./pages/OverviewPage";
import { SettingsPage } from "./pages/SettingsPage";
import { IntegrationsPage } from "./pages/IntegrationsPage";
import { BackgroundAgentsPage } from "./pages/BackgroundAgentsPage";
import { BugbotPage } from "./pages/BugbotPage";
import { UsagePage } from "./pages/UsagePage";
import { BillingPage } from "./pages/BillingPage";
import { HelpPage } from "./pages/HelpPage";
import { LoginPage } from "./pages/LoginPage";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: OverviewPage },
      { path: "settings", Component: SettingsPage },
      { path: "integrations", Component: IntegrationsPage },
      { path: "background-agents", Component: BackgroundAgentsPage },
      { path: "bugbot", Component: BugbotPage },
      { path: "usage", Component: UsagePage },
      { path: "billing", Component: BillingPage },
      { path: "help", Component: HelpPage },
    ],
  },
]);