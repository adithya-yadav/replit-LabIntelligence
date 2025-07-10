import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TestTube, Clock, AlertTriangle } from "lucide-react";

interface RecentTestsProps {
  tests?: any[];
  loading: boolean;
}

export default function RecentTests({ tests, loading }: RecentTestsProps) {
  if (loading) {
    return (
      <Card className="material-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Tests</CardTitle>
            <Skeleton className="h-6 w-16" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="ml-3 space-y-1">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Mock data if no tests available
  const mockTests = [
    {
      id: 1,
      name: "Complete Blood Count",
      patient: "John Smith • ID: 12345",
      status: "completed",
      date: "2 hours ago",
      icon: TestTube,
      iconColor: "text-primary",
      iconBg: "bg-blue-100",
    },
    {
      id: 2,
      name: "Liver Function Panel",
      patient: "Mary Johnson • ID: 67890",
      status: "in_progress",
      date: "30 min ago",
      icon: Clock,
      iconColor: "text-orange-600",
      iconBg: "bg-orange-100",
    },
    {
      id: 3,
      name: "Emergency Cardiac Panel",
      patient: "Robert Wilson • ID: 11111",
      status: "critical",
      date: "1 hour ago",
      icon: AlertTriangle,
      iconColor: "text-destructive",
      iconBg: "bg-red-100",
    },
  ];

  const testsToShow = tests?.length ? tests : mockTests;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Complete</Badge>;
      case "in_progress":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">In Progress</Badge>;
      case "critical":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Critical</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <Card className="material-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-foreground">Recent Tests</CardTitle>
          <Button variant="ghost" className="text-primary hover:text-primary-dark text-sm font-medium">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {testsToShow.map((test) => {
            const Icon = test.icon;
            return (
              <div key={test.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div className="flex items-center">
                  <div className={`w-10 h-10 ${test.iconBg} rounded-full flex items-center justify-center`}>
                    <Icon className={`h-4 w-4 ${test.iconColor}`} />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-foreground">{test.name}</p>
                    <p className="text-xs text-muted-foreground">{test.patient}</p>
                  </div>
                </div>
                <div className="text-right">
                  {getStatusBadge(test.status)}
                  <p className="text-xs text-muted-foreground mt-1">{test.date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
