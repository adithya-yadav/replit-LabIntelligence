import Sidebar from "@/components/layout/sidebar";
import TopBar from "@/components/layout/top-bar";
import MobileNav from "@/components/layout/mobile-nav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserCog, Plus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function UserManagement() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-background">
      <Sidebar />
      
      <main className="flex-1 flex flex-col">
        <TopBar />
        
        <div className="flex-1 p-4 lg:p-6 space-y-6 pb-20 lg:pb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">User Management</h2>
              <p className="text-muted-foreground mt-1">Manage laboratory staff and permissions</p>
            </div>
            <Button className="bg-primary hover:bg-primary-dark text-primary-foreground mt-4 lg:mt-0">
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users by name, email, or role..."
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          <Card className="material-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCog className="w-5 h-5 mr-2 text-primary" />
                Staff Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <UserCog className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No users found</h3>
                <p className="text-muted-foreground">Start by adding new staff members to the system</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      
      <MobileNav />
    </div>
  );
}
