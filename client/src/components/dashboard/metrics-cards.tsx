import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TestTube, Clock, Users, AlertTriangle } from "lucide-react";

interface MetricsCardsProps {
  metrics?: {
    todaysTests: number;
    pendingResults: number;
    activePatients: number;
    criticalAlerts: number;
  };
  loading: boolean;
}

export default function MetricsCards({ metrics, loading }: MetricsCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="material-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-8 w-12" />
                </div>
                <Skeleton className="h-12 w-12 rounded-full" />
              </div>
              <div className="mt-4 flex items-center">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-20 ml-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card className="material-shadow">
          <CardContent className="p-6">
            <div className="text-center text-muted-foreground">
              Failed to load metrics
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const cards = [
    {
      title: "Today's Tests",
      value: metrics.todaysTests,
      icon: TestTube,
      color: "bg-blue-100 text-primary",
      trend: "↗ 12%",
      trendColor: "text-secondary",
      description: "vs yesterday",
    },
    {
      title: "Pending Results",
      value: metrics.pendingResults,
      icon: Clock,
      color: "bg-orange-100 text-orange-600",
      trend: "↗ 5%",
      trendColor: "text-orange-600",
      description: "vs yesterday",
    },
    {
      title: "Active Patients",
      value: metrics.activePatients,
      icon: Users,
      color: "bg-green-100 text-secondary",
      trend: "↗ 8%",
      trendColor: "text-secondary",
      description: "vs last week",
    },
    {
      title: "Critical Alerts",
      value: metrics.criticalAlerts,
      icon: AlertTriangle,
      color: "bg-red-100 text-destructive",
      trend: "Requires attention",
      trendColor: "text-destructive",
      description: "",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card key={index} className="material-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{card.title}</p>
                  <p className="text-2xl font-bold text-foreground">{card.value}</p>
                </div>
                <div className={`p-3 rounded-full ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={card.trendColor}>{card.trend}</span>
                {card.description && (
                  <span className="text-muted-foreground ml-2">{card.description}</span>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
