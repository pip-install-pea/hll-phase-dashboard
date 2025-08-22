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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ScatterChart,
  Scatter,
} from "recharts";
import { Zap, Shield, Repeat, Layers, Download, RefreshCw } from "lucide-react";

// Sample data for Phase 2 charts
const scalabilityData = [
  { month: "Jan", capacity: 85, usage: 72, efficiency: 88 },
  { month: "Feb", capacity: 90, usage: 78, efficiency: 92 },
  { month: "Mar", capacity: 95, usage: 85, efficiency: 89 },
  { month: "Apr", capacity: 88, usage: 82, efficiency: 93 },
  { month: "May", capacity: 92, usage: 88, efficiency: 96 },
  { month: "Jun", capacity: 97, usage: 91, efficiency: 94 },
];

const securityData = [
  { category: "Authentication", score: 95 },
  { category: "Authorization", score: 88 },
  { category: "Data Encryption", score: 92 },
  { category: "Network Security", score: 85 },
  { category: "Compliance", score: 90 },
  { category: "Monitoring", score: 87 },
];

const integrationData = [
  {
    service: "Payment Gateway",
    status: "Active",
    uptime: 99.8,
    requests: 12500,
  },
  { service: "Email Service", status: "Active", uptime: 99.9, requests: 8900 },
  { service: "Analytics API", status: "Active", uptime: 98.5, requests: 25600 },
  {
    service: "SMS Gateway",
    status: "Maintenance",
    uptime: 97.2,
    requests: 4300,
  },
  { service: "Storage API", status: "Active", uptime: 99.7, requests: 18200 },
  { service: "CDN Service", status: "Active", uptime: 99.9, requests: 45000 },
];

const optimizationData = [
  { metric: "Database Queries", before: 150, after: 45, improvement: 70 },
  { metric: "API Response Time", before: 2.8, after: 1.2, improvement: 57 },
  { metric: "Memory Usage", before: 78, after: 52, improvement: 33 },
  { metric: "CPU Utilization", before: 85, after: 63, improvement: 26 },
  { metric: "Cache Hit Rate", before: 72, after: 91, improvement: 26 },
];

const reliabilityData = [
  { week: "W1", uptime: 99.2, mttr: 15, incidents: 3 },
  { week: "W2", uptime: 99.8, mttr: 8, incidents: 1 },
  { week: "W3", uptime: 99.5, mttr: 12, incidents: 2 },
  { week: "W4", uptime: 99.9, mttr: 5, incidents: 1 },
];

const featureAdoptionData = [
  { feature: "Advanced Search", adoption: 78, satisfaction: 4.2 },
  { feature: "Real-time Chat", adoption: 65, satisfaction: 4.5 },
  { feature: "Custom Dashboard", adoption: 42, satisfaction: 4.0 },
  { feature: "Mobile App", adoption: 89, satisfaction: 4.3 },
  { feature: "API Access", adoption: 35, satisfaction: 4.1 },
  { feature: "Export Tools", adoption: 56, satisfaction: 3.9 },
];

export default function Phase2Dashboard() {
  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Phase 2: Scaling & Optimization
          </h2>
          <p className="text-muted-foreground">
            Infrastructure scaling and performance optimization metrics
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
        {/* Chart 1: System Scalability */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              System Scalability Metrics
              <Badge variant="secondary">Live</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={scalabilityData}>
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
                  dataKey="capacity"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="System Capacity %"
                />
                <Area
                  type="monotone"
                  dataKey="usage"
                  stackId="2"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Resource Usage %"
                />
                <Area
                  type="monotone"
                  dataKey="efficiency"
                  stackId="3"
                  stroke="hsl(var(--info))"
                  fill="hsl(var(--info))"
                  fillOpacity={0.6}
                  name="Efficiency %"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: Security Assessment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-success" />
              Security Assessment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={securityData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis
                  dataKey="category"
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                />
                <Radar
                  name="Security Score"
                  dataKey="score"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 3: Integration Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-info" />
              Integration Services
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {integrationData.map((service) => (
                <div
                  key={service.service}
                  className="p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-sm">
                      {service.service}
                    </span>
                    <Badge
                      variant={
                        service.status === "Active" ? "default" : "destructive"
                      }
                      className={
                        service.status === "Active"
                          ? "bg-success/10 text-success"
                          : ""
                      }
                    >
                      {service.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Uptime: </span>
                      <span className="font-medium">{service.uptime}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Requests: </span>
                      <span className="font-medium">
                        {service.requests.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 4: Performance Optimization */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Optimization Results</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={optimizationData} layout="horizontal">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="metric"
                  type="category"
                  width={120}
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="before" fill="hsl(var(--muted))" name="Before" />
                <Bar dataKey="after" fill="hsl(var(--primary))" name="After" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 5: System Reliability */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Repeat className="w-5 h-5 text-warning" />
              System Reliability
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={reliabilityData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="hsl(var(--muted-foreground))"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="uptime"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  name="Uptime %"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="mttr"
                  stroke="hsl(var(--warning))"
                  strokeWidth={2}
                  name="MTTR (min)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="incidents"
                  stroke="hsl(var(--destructive))"
                  strokeWidth={2}
                  name="Incidents"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 6: Feature Adoption vs Satisfaction */}
        <Card>
          <CardHeader>
            <CardTitle>Feature Adoption vs Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <ScatterChart data={featureAdoptionData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="adoption"
                  name="Adoption Rate %"
                  stroke="hsl(var(--muted-foreground))"
                />
                <YAxis
                  dataKey="satisfaction"
                  name="Satisfaction Score"
                  stroke="hsl(var(--muted-foreground))"
                />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name, props) => [
                    `${value}${name === "adoption" ? "%" : ""}`,
                    name === "adoption"
                      ? "Adoption Rate"
                      : "Satisfaction Score",
                  ]}
                  labelFormatter={(label, payload) =>
                    payload?.[0]?.payload?.feature || ""
                  }
                />
                <Scatter fill="hsl(var(--primary))" />
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
