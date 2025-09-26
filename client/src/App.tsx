import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { 
  AlertTriangle, 
  FileText, 
  MapIcon, 
  Heart, 
  Users, 
  UserPlus 
} from "lucide-react";

// Import pages
import Dashboard from "@/pages/Dashboard";
import ReportIncident from "@/pages/ReportIncident";
import MapPage from "@/pages/Map";
import HealthCenters from "@/pages/HealthCenters";
import NGOs from "@/pages/NGOs";
import RegisterNGO from "@/pages/RegisterNGO";
import NotFound from "@/pages/not-found";

function AppSidebar() {
  const { t } = useTranslation();
  
  const menuItems = [
    {
      title: t('nav.alerts'),
      url: "/",
      icon: AlertTriangle,
    },
    {
      title: t('nav.report'),
      url: "/report",
      icon: FileText,
    },
    {
      title: t('nav.map'),
      url: "/map",
      icon: MapIcon,
    },
    {
      title: t('nav.health'),
      url: "/health",
      icon: Heart,
    },
    {
      title: t('nav.ngos'),
      url: "/ngos",
      icon: Users,
    },
    {
      title: t('nav.register_ngo'),
      url: "/register-ngo",
      icon: UserPlus,
    },
  ];

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-base font-semibold">
            DisasterWatch
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/report" component={ReportIncident} />
      <Route path="/map" component={MapPage} />
      <Route path="/health" component={HealthCenters} />
      <Route path="/ngos" component={NGOs} />
      <Route path="/register-ngo" component={RegisterNGO} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="disaster-app-theme">
        <TooltipProvider>
          <SidebarProvider style={style as React.CSSProperties}>
            <div className="flex h-screen w-full">
              <AppSidebar />
              <div className="flex flex-col flex-1">
                <header className="flex items-center justify-between p-4 border-b bg-background">
                  <div className="flex items-center gap-3">
                    <SidebarTrigger data-testid="button-sidebar-toggle" />
                    <div className="hidden sm:block">
                      <h1 className="text-lg font-semibold text-foreground">DisasterWatch</h1>
                      <p className="text-xs text-muted-foreground">Emergency Management Platform</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <LanguageSwitcher />
                    <ThemeToggle />
                  </div>
                </header>
                <main className="flex-1 overflow-auto">
                  <Router />
                </main>
              </div>
            </div>
          </SidebarProvider>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}