import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/top-bar";
import MobileNav from "@/components/layout/mobile-nav";
import MetricsCards from "@/components/dashboard/metrics-cards";
import QuickActions from "@/components/dashboard/quick-actions";
import RecentTests from "@/components/dashboard/recent-tests";
import PendingTasks from "@/components/dashboard/pending-tasks";
import SystemStatus from "@/components/dashboard/system-status";
import SyncStatus from "@/components/common/sync-status";
import { Button } from "@/components/ui/button";
import { Plus, Download } from "lucide-react";

export default function Dashboard() {
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["/api/dashboard/metrics"],
  });

  const { data: recentTests, isLoading: testsLoading } = useQuery({
    queryKey: ["/api/dashboard/recent-tests"],
  });

  const { data: pendingTasks, isLoading: tasksLoading } = useQuery({
    queryKey: ["/api/dashboard/pending-tasks"],
  });

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <TopBar />
        
        <div className="flex-1 p-4 lg:p-6 space-y-6 pb-20 lg:pb-6">
          {/* Dashboard Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
              <p className="text-muted-foreground mt-1">Welcome back, Dr. Johnson. Here's your lab overview.</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                New Patient
              </Button>
              <Button variant="outline" className="border-border text-foreground hover:bg-muted">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Metrics Cards */}
          <MetricsCards metrics={metrics} loading={metricsLoading} />

          {/* Quick Actions */}
          <QuickActions />

          {/* Recent Tests & Pending Tasks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentTests tests={recentTests} loading={testsLoading} />
            <PendingTasks tasks={pendingTasks} loading={tasksLoading} />
          </div>

          {/* System Status */}
          <SystemStatus />
        </div>
      </main>
      
      <MobileNav />
      <SyncStatus />
    </div>
  );
}
