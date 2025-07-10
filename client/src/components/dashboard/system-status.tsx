import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, FolderSync, HardDrive } from "lucide-react";

export default function SystemStatus() {
  const statusItems = [
    {
      name: "Database",
      status: "Operational",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
    },
    {
      name: "FolderSync Status",
      status: "Up to date",
      icon: FolderSync,
      color: "text-green-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
    },
    {
      name: "Storage",
      status: "78% used",
      icon: HardDrive,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      iconBg: "bg-orange-100",
    },
  ];

  return (
    <Card className="material-shadow">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-foreground">System Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {statusItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.name} className={`flex items-center p-3 ${item.bgColor} rounded-lg`}>
                <div className="flex-shrink-0">
                  <div className={`w-8 h-8 ${item.iconBg} rounded-full flex items-center justify-center`}>
                    <Icon className={`h-4 w-4 ${item.color}`} />
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className={`text-xs ${item.color}`}>{item.status}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
