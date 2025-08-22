import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  TrendingUp,
  Users,
  Target,
  Clock,
  Download,
  RefreshCw,
} from "lucide-react";

// Sample data for Phase 1 charts
const userGrowthData = [
  { month: "Jan", users: 1200, newUsers: 300, activeUsers: 950 },
  { month: "Feb", users: 1580, newUsers: 380, activeUsers: 1250 },
  { month: "Mar", users: 2100, newUsers: 520, activeUsers: 1680 },
  { month: "Apr", users: 2800, newUsers: 700, activeUsers: 2240 },
  { month: "May", users: 3200, newUsers: 400, activeUsers: 2880 },
  { month: "Jun", users: 3800, newUsers: 600, activeUsers: 3420 },
];

const revenueData = [
  { month: "Jan", revenue: 12500, target: 15000, growth: 8.2 },
  { month: "Feb", revenue: 18900, target: 20000, growth: 12.1 },
  { month: "Mar", revenue: 25600, target: 25000, growth: 15.8 },
  { month: "Apr", revenue: 32200, target: 30000, growth: 18.3 },
  { month: "May", revenue: 28800, target: 35000, growth: -2.1 },
  { month: "Jun", revenue: 41200, target: 40000, growth: 22.4 },
];

const engagementData = [
  { name: "Daily Active", value: 68, color: "#10B981" },
  { name: "Weekly Active", value: 85, color: "#06B6D4" },
  { name: "Monthly Active", value: 92, color: "#8B5CF6" },
  { name: "Inactive", value: 8, color: "#F59E0B" },
];

const conversionFunnelData = [
  { stage: "Visitors", count: 10000, rate: 100 },
  { stage: "Sign ups", count: 2500, rate: 25 },
  { stage: "Active Users", count: 1800, rate: 18 },
  { stage: "Subscribers", count: 720, rate: 7.2 },
  { stage: "Premium", count: 180, rate: 1.8 },
];

const performanceData = [
  { metric: "Load Time", value: 2.1, benchmark: 3.0, status: "good" },
  { metric: "Response Time", value: 0.8, benchmark: 1.5, status: "good" },
  { metric: "Error Rate", value: 0.2, benchmark: 1.0, status: "good" },
  { metric: "Uptime", value: 99.8, benchmark: 99.5, status: "good" },
];

const satisfactionData = [
  { week: "W1", nps: 8.2, csat: 4.3, ces: 3.8 },
  { week: "W2", nps: 8.5, csat: 4.4, ces: 3.6 },
  { week: "W3", nps: 8.8, csat: 4.6, ces: 3.4 },
  { week: "W4", nps: 9.1, csat: 4.5, ces: 3.5 },
];

export default function Phase1Dashboard() {
  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Phase 1: Foundation & Launch
          </h2>
          <p className="text-muted-foreground">
            User acquisition and platform establishment metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: User Growth */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              User Growth Trends
              <Badge variant="secondary">Real-time</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={userGrowthData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="users"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Total Users"
                />
                <Area
                  type="monotone"
                  dataKey="activeUsers"
                  stackId="2"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Active Users"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: Revenue vs Target */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              Revenue vs Target
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={revenueData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="revenue"
                  fill="hsl(var(--primary))"
                  name="Actual Revenue"
                />
                <Bar
                  dataKey="target"
                  fill="hsl(var(--muted))"
                  name="Target Revenue"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 3: User Engagement Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-info" />
              User Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={engagementData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {engagementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 4: Conversion Funnel */}
        <Card>
          <CardHeader>
            <CardTitle>Conversion Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {conversionFunnelData.map((stage, index) => (
                <div key={stage.stage} className="relative">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">{stage.stage}</span>
                    <span className="text-sm text-muted-foreground">
                      {stage.count.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3">
                    <div
                      className="bg-primary h-3 rounded-full transition-all duration-300"
                      style={{ width: `${stage.rate}%` }}
                    />
                  </div>
                  <div className="text-right text-xs text-muted-foreground mt-1">
                    {stage.rate}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 5: Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-warning" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceData.map((metric) => (
                <div
                  key={metric.metric}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-sm">{metric.metric}</p>
                    <p className="text-xs text-muted-foreground">
                      Benchmark: {metric.benchmark}
                      {metric.metric.includes("Time")
                        ? "s"
                        : metric.metric === "Uptime"
                          ? "%"
                          : "%"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-success">
                      {metric.value}
                      {metric.metric.includes("Time") ? "s" : "%"}
                    </p>
                    <Badge
                      variant="default"
                      className="bg-success/10 text-success"
                    >
                      Good
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 6: Customer Satisfaction */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Satisfaction Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={satisfactionData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="nps"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="NPS Score"
                />
                <Line
                  type="monotone"
                  dataKey="csat"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  name="CSAT Score"
                />
                <Line
                  type="monotone"
                  dataKey="ces"
                  stroke="hsl(var(--info))"
                  strokeWidth={2}
                  name="CES Score"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
