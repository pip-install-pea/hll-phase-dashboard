import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bell,
  Settings,
  TrendingUp,
  Users,
  BarChart3,
  PieChart,
  Activity,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Phase1Dashboard from "@/components/dashboards/Phase1Dashboard";
import Phase2Dashboard from "@/components/dashboards/Phase2Dashboard";
import Phase3Dashboard from "@/components/dashboards/Phase3Dashboard";
import Phase4Dashboard from "@/components/dashboards/Phase4Dashboard";

type Phase = "overview" | "phase1" | "phase2" | "phase3" | "phase4";

interface PhaseData {
  name: string;
  progress: number;
  status: "active" | "completed" | "pending";
  startDate: string;
  endDate: string;
}

const phaseData: Record<Phase, PhaseData> = {
  overview: {
    name: "Overview",
    progress: 18,
    status: "active",
    startDate: "",
    endDate: "",
  },
  phase1: {
    name: "Planning",
    progress: 35,
    status: "active",
    startDate: "Month 1",
    endDate: "Month 2",
  },
  phase2: {
    name: "Implementation",
    progress: 15,
    status: "pending",
    startDate: "Month 3",
    endDate: "Month 7",
  },
  phase3: {
    name: "Monitoring",
    progress: 5,
    status: "pending",
    startDate: "Month 6",
    endDate: "Month 9",
  },
  phase4: {
    name: "Scalability",
    progress: 0,
    status: "pending",
    startDate: "Month 10",
    endDate: "Year 3",
  },
};

const districts = [
  "All Districts",
  "Bangalore Urban",
  "Bangalore Rural",
  "Mysore",
  "Mandya",
  "Hassan",
  "Tumkur",
  "Hubli",
  "Mangalore",
  "Belgaum",
];

export default function Index() {
  const [activePhase, setActivePhase] = useState<Phase>("overview");
  const [selectedDistrict, setSelectedDistrict] =
    useState<string>("All Districts");
  const [watchedFields, setWatchedFields] = useState<string[]>([
    "beneficiaries",
    "distribution",
    "awareness",
  ]);

  const notifications = [
    {
      id: 1,
      message: "Project Kick-off completed successfully",
      time: "3 days ago",
      type: "success",
    },
    {
      id: 2,
      message: "Baseline survey in progress across divisions",
      time: "1 day ago",
      type: "info",
    },
    {
      id: 3,
      message: "IEC material development pending approval",
      time: "6 hours ago",
      type: "warning",
    },
  ];

  const analyticsCards = [
    {
      title: "Target Beneficiaries",
      value: "9.2L",
      change: "920,000 Women",
      icon: Users,
      color: "text-pastel-green",
    },
    {
      title: "Cups Distributed",
      value: "6.1L",
      change: "610,000 / 1,580,000",
      icon: TrendingUp,
      color: "text-success",
    },
    {
      title: "Distribution Rate",
      value: "38.6%",
      change: "Beneficiaries Reached",
      icon: BarChart3,
      color: "text-info",
    },
    {
      title: "Project Progress",
      value: "18%",
      change: "Planning Phase",
      icon: Activity,
      color: "text-pastel-green-dark",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Menstrual Cup Awareness & Distribution
              </h1>
              <p className="text-muted-foreground">
                Empowering 9.2 Lakh Female Construction Workers | HLL Lifecare
                Limited
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Select
                value={selectedDistrict}
                onValueChange={setSelectedDistrict}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select District" />
                </SelectTrigger>
                <SelectContent>
                  {districts.map((district) => (
                    <SelectItem key={district} value={district}>
                      {district}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <div className="relative">
                <Button variant="outline" size="sm">
                  <Bell className="w-4 h-4" />
                </Button>
                <Badge className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground px-1 py-0 text-xs">
                  3
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Dashboard Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Phase Navigation */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="w-5 h-5 text-primary" />
                  Project Phases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4">
                  {(Object.keys(phaseData) as Phase[]).map((phase) => (
                    <div key={phase} className="flex-1">
                      <Button
                        variant={activePhase === phase ? "default" : "outline"}
                        className={cn(
                          "w-full mb-3 justify-start",
                          activePhase === phase &&
                            "bg-primary text-primary-foreground",
                        )}
                        onClick={() => setActivePhase(phase)}
                      >
                        <span className="flex items-center gap-2">
                          {phaseData[phase].name}
                          <Badge
                            variant={
                              phaseData[phase].status === "completed"
                                ? "default"
                                : phaseData[phase].status === "active"
                                  ? "secondary"
                                  : "outline"
                            }
                            className="ml-auto"
                          >
                            {phaseData[phase].status}
                          </Badge>
                        </span>
                      </Button>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            Progress
                          </span>
                          <span className="font-medium">
                            {phaseData[phase].progress}%
                          </span>
                        </div>
                        <Progress
                          value={phaseData[phase].progress}
                          className="h-2"
                        />
                        {phase !== "overview" && (
                          <div className="text-xs text-muted-foreground">
                            {phaseData[phase].startDate} -{" "}
                            {phaseData[phase].endDate}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Analytics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {analyticsCards.map((card, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {card.title}
                        </p>
                        <p className="text-2xl font-bold text-foreground">
                          {card.value}
                        </p>
                        <p className={cn("text-sm font-medium", card.color)}>
                          {card.change}
                        </p>
                      </div>
                      <card.icon className={cn("w-8 h-8", card.color)} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Dashboard Content Area */}
            {activePhase === "overview" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-primary" />
                    Consolidated Overview Dashboard
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">All Phases</Badge>
                    <Badge variant="outline">Real-time Data</Badge>
                    <Badge variant="outline">Executive Summary</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg text-foreground">
                        Planning
                      </h3>
                      <div className="space-y-3">
                        <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                          <p className="text-sm font-medium text-success">
                            Project Kick-off
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            100%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Completed
                          </p>
                        </div>
                        <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                          <p className="text-sm font-medium text-primary">
                            Baseline Survey
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            65%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Divisions Covered
                          </p>
                        </div>
                        <div className="p-4 bg-info/10 rounded-lg border border-info/20">
                          <p className="text-sm font-medium text-info">
                            IEC Materials
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            27,520
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Total Developed
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg text-foreground">
                        Implementation
                      </h3>
                      <div className="space-y-3">
                        <div className="p-4 bg-info/10 rounded-lg border border-info/20">
                          <p className="text-sm font-medium text-info">
                            Mobile Vans Ready
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            12
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Units Deployed
                          </p>
                        </div>
                        <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
                          <p className="text-sm font-medium text-warning">
                            Cups Procured
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            0%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Target: 15.8L Units
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-semibold text-lg text-foreground">
                        Monitoring
                      </h3>
                      <div className="space-y-3">
                        <div className="p-4 bg-pastel-green/10 rounded-lg border border-pastel-green/20">
                          <p className="text-sm font-medium text-pastel-green">
                            Feedback Collection
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            0%
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Target: 75% of Beneficiaries
                          </p>
                        </div>
                        <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                          <p className="text-sm font-medium text-success">
                            Impact Assessment
                          </p>
                          <p className="text-2xl font-bold text-foreground">
                            Pending
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Final Report
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activePhase === "phase1" && <Phase1Dashboard />}
            {activePhase === "phase2" && <Phase2Dashboard />}
            {activePhase === "phase3" && <Phase3Dashboard />}
            {activePhase === "phase4" && <Phase4Dashboard />}

            {/* Field Configurator */}
            <Card>
              <CardHeader>
                <CardTitle>Data Fields Configuration</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Select which data fields to monitor in your dashboard
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {[
                    "beneficiaries",
                    "distribution",
                    "awareness",
                    "procurement",
                    "training",
                    "feedback",
                    "vans-deployment",
                    "survey-completion",
                  ].map((field) => (
                    <Button
                      key={field}
                      variant={
                        watchedFields.includes(field) ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => {
                        setWatchedFields((prev) =>
                          prev.includes(field)
                            ? prev.filter((f) => f !== field)
                            : [...prev, field],
                        );
                      }}
                      className="capitalize"
                    >
                      {field}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Panel */}
          <div className="space-y-6">
            {/* Baseline Survey */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Baseline Survey
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Divisions Coverage</span>
                    <span className="font-medium">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Target: 100% Divisions</span>
                    <span className="font-medium">Ongoing</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div className="space-y-2">
                  <Button className="w-full" size="sm">
                    View Survey Progress
                  </Button>
                  <Button variant="outline" className="w-full" size="sm">
                    Fill Survey Form
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="p-3 rounded-lg bg-muted/50 border border-border"
                  >
                    <div className="flex items-start gap-2">
                      <div
                        className={cn(
                          "w-2 h-2 rounded-full mt-2 flex-shrink-0",
                          notification.type === "success" && "bg-success",
                          notification.type === "info" && "bg-info",
                          notification.type === "warning" && "bg-warning",
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full" size="sm">
                  View All Notifications
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  size="sm"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  size="sm"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Manage Team
                </Button>
                <Button
                  className="w-full justify-start"
                  variant="outline"
                  size="sm"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Review
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
