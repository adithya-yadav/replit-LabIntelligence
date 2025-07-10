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
import { Plus, Search, Filter, MoreHorizontal } from "lucide-react";

export default function Patients() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: patients, isLoading } = useQuery({
    queryKey: ["/api/patients"],
  });

  const mockPatients = [
    {
      id: 1,
      patientId: "P001",
      firstName: "John",
      lastName: "Smith",
      phone: "+1-234-567-8900",
      email: "john.smith@email.com",
      gender: "Male",
      age: 45,
      lastVisit: "2024-01-15",
      status: "Active",
    },
    {
      id: 2,
      patientId: "P002",
      firstName: "Mary",
      lastName: "Johnson",
      phone: "+1-234-567-8901",
      email: "mary.johnson@email.com",
      gender: "Female",
      age: 32,
      lastVisit: "2024-01-12",
      status: "Active",
    },
    {
      id: 3,
      patientId: "P003",
      firstName: "Robert",
      lastName: "Wilson",
      phone: "+1-234-567-8902",
      email: "robert.wilson@email.com",
      gender: "Male",
      age: 67,
      lastVisit: "2024-01-10",
      status: "Inactive",
    },
  ];

  const patientsData = patients?.length ? patients : mockPatients;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <TopBar />
        
        <div className="flex-1 p-4 lg:p-6 space-y-6 pb-20 lg:pb-6">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Patients</h2>
              <p className="text-muted-foreground mt-1">Manage patient records and information</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button className="bg-primary hover:bg-primary-dark text-primary-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Patient
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients by name, ID, phone, or email..."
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

          {/* Patients Table */}
          <Card className="material-shadow">
            <CardHeader>
              <CardTitle>Patient Records</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-24" />
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-8 w-8" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {patientsData.map((patient) => (
                    <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-primary font-medium">
                            {patient.firstName[0]}{patient.lastName[0]}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-medium text-foreground">
                              {patient.firstName} {patient.lastName}
                            </h3>
                            <Badge variant="outline" className="text-xs">
                              {patient.patientId}
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{patient.phone}</span>
                            <span>{patient.email}</span>
                            <span>{patient.gender}, {patient.age} years</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <Badge 
                            variant={patient.status === "Active" ? "default" : "secondary"}
                            className={patient.status === "Active" ? "bg-green-100 text-green-800" : ""}
                          >
                            {patient.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">
                            Last visit: {patient.lastVisit}
                          </p>
                        </div>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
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
