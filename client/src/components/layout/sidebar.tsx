import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import SyncStatus from "@/components/common/sync-status";
import { 
  Activity, 
  Users, 
  TestTube, 
  FileText, 
  Package, 
  Settings, 
  UserCog,
  Dna
} from "lucide-react";

const navigation = [
  { name: "Dashboard", href: "/", icon: Activity },
  { name: "Patients", href: "/patients", icon: Users },
  { name: "Tests & Results", href: "/tests", icon: TestTube },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Sample Management", href: "/sample-management", icon: Package },
  { name: "User Management", href: "/user-management", icon: UserCog },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const [location] = useLocation();

  // Mock user data - in real app this would come from auth context
  const currentUser = {
    name: "Dr. Sarah Johnson",
    role: "Lab Director",
    initials: "DR",
  };

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-card shadow-lg border-r border-border">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-border">
        <h1 className="text-2xl font-bold text-primary flex items-center">
          <Dna className="mr-2 h-7 w-7" />
          LabSync Pro
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Diagnostic Laboratory Management</p>
      </div>
      
      {/* User Profile */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-medium">
            {currentUser.initials}
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-foreground">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground">{currentUser.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          
          return (
            <Link key={item.name} href={item.href}>
              <a
                className={cn(
                  "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "text-primary bg-primary/10 border border-primary/20"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="mr-3 h-4 w-4" />
                {item.name}
              </a>
            </Link>
          );
        })}
      </nav>

      {/* Sync Status */}
      <div className="p-4 border-t border-border">
        <SyncStatus />
      </div>
    </aside>
  );
}
