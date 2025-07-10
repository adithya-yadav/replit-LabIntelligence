import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/top-bar";
import MobileNav from "@/components/layout/mobile-nav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, Filter, TestTube, Clock, CheckCircle, AlertTriangle } from "lucide-react";

export default function Tests() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: tests, isLoading } = useQuery({
    queryKey: ["/api/tests"],
  });

  const mockTests = [
    {
      id: 1,
      testNumber: "T001",
      testName: "Complete Blood Count",
      patient: "John Smith",
      patientId: "P001",
      status: "completed",
      priority: "medium",
      requestedDate: "2024-01-15",
      completedDate: "2024-01-15",
      technician: "Dr. Adams",
    },
    {
      id: 2,
      testNumber: "T002",
      testName: "Liver Function Panel",
      patient: "Mary Johnson",
      patientId: "P002",
      status: "in_progress",
      priority: "high",
      requestedDate: "2024-01-15",
      completedDate: null,
      technician: "Dr. Brown",
    },
    {
      id: 3,
      testNumber: "T003",
      testName: "Emergency Cardiac Panel",
      patient: "Robert Wilson",
      patientId: "P003",
      status: "critical",
      priority: "critical",
      requestedDate: "2024-01-15",
      completedDate: null,
      technician: "Dr. Smith",
    },
  ];

  const testsData = tests?.length ? tests : mockTests;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "in_progress":
        return <Clock className="h-4 w-4 text-orange-600" />;
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return <TestTube className="h-4 w-4 text-blue-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case "in_progress":
        return <Badge className="bg-orange-100 text-orange-800">In Progress</Badge>;
      case "critical":
        return <Badge className="bg-red-100 text-red-800">Critical</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "critical":
        return <Badge className="bg-red-100 text-red-800">Critical</Badge>;
      case "high":
        return <Badge className="bg-orange-100 text-orange-800">High</Badge>;
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case "low":
        return <Badge className="bg-green-100 text-green-800">Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <TopBar />
        
        <div className="flex-1 p-4 lg:p-6 space-y-6 pb-20 lg:pb-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Tests & Results</h2>
              <p className="text-muted-foreground mt-1">Manage laboratory tests and results</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                New Test
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tests by number, patient name, or test type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Tests Table */}
          <Card className="material-shadow">
            <CardHeader>
              <CardTitle>Test Records</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-24" />
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-6 w-16" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {testsData.map((test) => (
                    <div key={test.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          {getStatusIcon(test.status)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium text-foreground">{test.testName}</h3>
                            <Badge variant="outline" className="text-xs">
                              {test.testNumber}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{test.patient} • {test.patientId}</span>
                            <span>Requested: {test.requestedDate}</span>
                            <span>Technician: {test.technician}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right space-y-1">
                          <div className="flex items-center space-x-2">
                            {getStatusBadge(test.status)}
                            {getPriorityBadge(test.priority)}
                          </div>
                          {test.completedDate && (
                            <p className="text-xs text-muted-foreground">
                              Completed: {test.completedDate}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      
      <MobileNav />
    </div>
  );
}
