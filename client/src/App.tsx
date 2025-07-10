import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Patients from "@/pages/patients";
import Tests from "@/pages/tests";
import Reports from "@/pages/reports";
import SampleManagement from "@/pages/sample-management";
import UserManagement from "@/pages/user-management";
import Settings from "@/pages/settings";
import { useOfflineSync } from "@/hooks/use-offline-sync";
import { useEffect } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/patients" component={Patients} />
      <Route path="/tests" component={Tests} />
      <Route path="/reports" component={Reports} />
      <Route path="/sample-management" component={SampleManagement} />
      <Route path="/user-management" component={UserManagement} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const { syncOfflineData } = useOfflineSync();

  useEffect(() => {
    // Sync offline data when app starts
    syncOfflineData();
    
    // Set up periodic sync
    const interval = setInterval(() => {
      syncOfflineData();
    }, 60000); // Sync every minute

    return () => clearInterval(interval);
  }, [syncOfflineData]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
