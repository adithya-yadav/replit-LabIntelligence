import { Button } from "@/components/ui/button";
import { Menu, Bell, Dna } from "lucide-react";
import SyncStatus from "@/components/common/sync-status";

export default function TopBar() {
  return (
    <header className="bg-card shadow-sm border-b border-border lg:hidden">
      <div className="flex items-center justify-between p-4">
        <Button variant="ghost" size="icon">
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center">
          <Dna className="h-5 w-5 text-primary mr-2" />
          <h1 className="text-lg font-medium text-primary">LabSync Pro</h1>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="lg:hidden">
            <SyncStatus compact />
          </div>
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
