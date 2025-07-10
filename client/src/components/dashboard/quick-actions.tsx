import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  UserPlus, 
  ClipboardList, 
  TestTube, 
  Printer, 
  Package, 
  BarChart3 
} from "lucide-react";

const quickActions = [
  { name: "Add Patient", icon: UserPlus, action: () => {} },
  { name: "New Test", icon: ClipboardList, action: () => {} },
  { name: "Lab Results", icon: TestTube, action: () => {} },
  { name: "Print Report", icon: Printer, action: () => {} },
  { name: "Inventory", icon: Package, action: () => {} },
  { name: "Analytics", icon: BarChart3, action: () => {} },
];

export default function QuickActions() {
  return (
    <Card className="material-shadow">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.name}
                variant="outline"
                className="flex flex-col items-center p-4 h-auto hover:bg-muted border-border"
                onClick={action.action}
              >
                <Icon className="h-6 w-6 text-primary mb-2" />
                <span className="text-sm text-foreground">{action.name}</span>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
