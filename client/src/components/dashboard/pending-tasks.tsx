import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";

interface PendingTasksProps {
  tasks?: any[];
  loading: boolean;
}

export default function PendingTasks({ tasks, loading }: PendingTasksProps) {
  if (loading) {
    return (
      <Card className="material-shadow">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Pending Tasks</CardTitle>
            <Skeleton className="h-6 w-16" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-start p-3 bg-muted rounded-lg">
                <Skeleton className="h-4 w-4 mt-1 mr-3" />
                <div className="flex-1 space-y-1">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-3 w-3/4" />
                  <div className="flex items-center mt-2">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-3 w-20 ml-2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  // Mock data if no tasks available
  const mockTasks = [
    {
      id: 1,
      title: "Review critical lab results for Patient #12345",
      description: "Abnormal glucose levels detected - requires immediate attention",
      priority: "high",
      dueDate: "Due: Today 5:00 PM",
      completed: false,
    },
    {
      id: 2,
      title: "Update quality control protocols",
      description: "Monthly review and update of laboratory procedures",
      priority: "medium",
      dueDate: "Due: Tomorrow",
      completed: false,
    },
    {
      id: 3,
      title: "Inventory check - Reagents",
      description: "Weekly inventory management and reorder supplies",
      priority: "low",
      dueDate: "Due: Friday",
      completed: false,
    },
  ];

  const tasksToShow = tasks?.length ? tasks : mockTasks;

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High Priority</Badge>;
      case "medium":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Medium Priority</Badge>;
      case "low":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Low Priority</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  return (
    <Card className="material-shadow">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-foreground">Pending Tasks</CardTitle>
          <Button variant="ghost" className="text-primary hover:text-primary-dark text-sm font-medium">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tasksToShow.map((task) => (
            <div key={task.id} className="flex items-start p-3 bg-muted rounded-lg">
              <Checkbox 
                className="mt-1 mr-3"
                checked={task.completed}
                onCheckedChange={() => {}}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{task.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{task.description}</p>
                <div className="flex items-center mt-2">
                  {getPriorityBadge(task.priority)}
                  <span className="text-xs text-muted-foreground ml-2">{task.dueDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
