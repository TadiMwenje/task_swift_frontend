"use client";

import { useState, useEffect } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Building2,
  LayoutDashboard,
  CheckSquare,
  FileText,
  BarChart3,
  Users,
  Settings,
  Bell,
  Calendar,
  MapPin,
  ClipboardList,
  UserCheck,
  ChevronUp,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

interface User {
  email: string;
  role: string;
  name: string;
}

const roleMenuItems = {
  "it-admin": [
    { title: "Dashboard", url: "/dashboard/it-admin", icon: LayoutDashboard },
    { title: "User Management", url: "/dashboard/it-admin/users", icon: Users },
    {
      title: "System Settings",
      url: "/dashboard/it-admin/settings",
      icon: Settings,
    },
    {
      title: "Integration Logs",
      url: "/dashboard/it-admin/logs",
      icon: FileText,
    },
    { title: "Reports", url: "/dashboard/it-admin/reports", icon: BarChart3 },
  ],
  "executive-manager": [
    {
      title: "Dashboard",
      url: "/dashboard/executive-manager",
      icon: LayoutDashboard,
    },
    {
      title: "Overview",
      url: "/dashboard/executive-manager/stores",
      icon: Building2,
    },
    {
      title: "Production Analytics",
      url: "/dashboard/executive-manager/analytics",
      icon: BarChart3,
    },
    {
      title: "Operations Comparison",
      url: "/dashboard/executive-manager/regions",
      icon: MapPin,
    },
    {
      title: "Reports",
      url: "/dashboard/executive-manager/reports",
      icon: FileText,
    },
  ],
  "dept-head": [
    { title: "Dashboard", url: "/dashboard/dept-head", icon: LayoutDashboard },
    { title: "Tasks", url: "/dashboard/dept-head/tasks", icon: CheckSquare },
    { title: "Reports", url: "/dashboard/dept-head/reports", icon: BarChart3 },
    {
      title: "Templates",
      url: "/dashboard/dept-head/templates",
      icon: FileText,
    },
  ],
  rgm: [
    { title: "Dashboard", url: "/dashboard/rgm", icon: LayoutDashboard },
    {
      title: "Operations Tasks",
      url: "/dashboard/rgm/tasks",
      icon: CheckSquare,
    },
    {
      title: "Production Performance",
      url: "/dashboard/rgm/performance",
      icon: BarChart3,
    },
    { title: "Field Operations", url: "/dashboard/rgm/field", icon: MapPin },
  ],
  "store-manager": [
    {
      title: "Dashboard",
      url: "/dashboard/store-manager",
      icon: LayoutDashboard,
    },
    {
      title: "Shift Tasks",
      url: "/dashboard/store-manager/tasks",
      icon: CheckSquare,
    },
    {
      title: "Safety Checklists",
      url: "/dashboard/store-manager/checklists",
      icon: ClipboardList,
    },
    {
      title: "Team Management",
      url: "/dashboard/store-manager/team",
      icon: Users,
    },
    {
      title: "Shift Reports",
      url: "/dashboard/store-manager/reports",
      icon: BarChart3,
    },
  ],
  "team-leader": [
    {
      title: "Dashboard",
      url: "/dashboard/team-leader",
      icon: LayoutDashboard,
    },
    {
      title: "Team Tasks",
      url: "/dashboard/team-leader/tasks",
      icon: CheckSquare,
    },
    {
      title: "Daily Operations",
      url: "/dashboard/team-leader/operations",
      icon: Calendar,
    },
    {
      title: "Escalations",
      url: "/dashboard/team-leader/escalations",
      icon: Bell,
    },
  ],
  "field-manager": [
    {
      title: "Dashboard",
      url: "/dashboard/field-manager",
      icon: LayoutDashboard,
    },
    {
      title: "Engineering Tasks",
      url: "/dashboard/field-manager/tasks",
      icon: CheckSquare,
    },
    {
      title: "Safety Compliance",
      url: "/dashboard/field-manager/compliance",
      icon: UserCheck,
    },
    {
      title: "Technical Reports",
      url: "/dashboard/field-manager/audits",
      icon: FileText,
    },
  ],
  staff: [
    { title: "Dashboard", url: "/dashboard/staff", icon: LayoutDashboard },
    { title: "My Tasks", url: "/dashboard/staff/tasks", icon: CheckSquare },
    {
      title: "Safety Checklists",
      url: "/dashboard/staff/checklists",
      icon: ClipboardList,
    },
    {
      title: "Work Schedule",
      url: "/dashboard/staff/calendar",
      icon: Calendar,
    },
  ],
};

const roleDisplayNames = {
  "it-admin": "IT Administrator",
  "executive-manager": "Manager",
  "dept-head": "Department Head",
  rgm: "Operations Manager",
  "store-manager": "Shift Supervisor",
  "team-leader": "Team Leader",
  "field-manager": "Field Engineer",
  staff: "Staff",
};

export function AppSidebar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (!user) return null;

  const menuItems =
    roleMenuItems[user.role as keyof typeof roleMenuItems] || [];
  const roleDisplayName =
    roleDisplayNames[user.role as keyof typeof roleDisplayNames] || user.role;

  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="border-b border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex items-center gap-3 px-3 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/70 rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-background" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">TaskSwift</h2>
              <p className="text-xs text-muted-foreground">
                A member of Kuvimba Mining House
              </p>
              <p className="text-sm text-accent font-medium">Task Management</p>
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 mb-2">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.url}
                    className="h-11 px-3 rounded-lg transition-all duration-200 hover:bg-accent/10 data-[active=true]:bg-gradient-to-r data-[active=true]:from-primary/10 data-[active=true]:to-accent/10 data-[active=true]:border-l-4 data-[active=true]:border-primary data-[active=true]:font-semibold"
                  >
                    <Link href={item.url} className="flex items-center gap-3">
                      <item.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="text-sm">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-border/50 bg-gradient-to-r from-primary/5 to-accent/5 p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-14 px-3 rounded-lg hover:bg-white/50 transition-colors">
                  <div className="flex items-center gap-3 w-full">
                    <Avatar className="h-10 w-10 border-2 border-primary/20">
                      <AvatarImage src="/placeholder-user.jpg" />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white font-semibold">
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-sm text-foreground">
                        {user.name}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className="text-xs px-2 py-0.5"
                        >
                          {roleDisplayName}
                        </Badge>
                      </div>
                    </div>
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  </div>
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" className="w-64 mb-2">
                <DropdownMenuItem className="flex items-center gap-2 p-3">
                  <Settings className="h-4 w-4" />
                  <span>Account Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex items-center gap-2 p-3 text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
