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
  Truck,
  Package,
  Users,
  MapPin,
  Download,
  RefreshCw,
} from "lucide-react";

// Sample data for Phase 2 - Implementation & Distribution
const mobileVanDeploymentData = [
  { region: "Bangalore Urban", vans: 3, coverage: 85, beneficiaries: 45000 },
  { region: "Bangalore Rural", vans: 2, coverage: 70, beneficiaries: 28000 },
  { region: "Mysore", vans: 2, coverage: 75, beneficiaries: 32000 },
  { region: "Mandya", vans: 1, coverage: 60, beneficiaries: 18000 },
  { region: "Hassan", vans: 2, coverage: 80, beneficiaries: 35000 },
  { region: "Tumkur", vans: 2, coverage: 72, beneficiaries: 30000 },
];

const procurementStatusData = [
  {
    supplier: "HLL Lifecare",
    ordered: 500000,
    received: 250000,
    quality_check: 240000,
    distributed: 180000,
  },
  {
    supplier: "Partner Supplier A",
    ordered: 400000,
    received: 350000,
    quality_check: 320000,
    distributed: 280000,
  },
  {
    supplier: "Partner Supplier B",
    ordered: 350000,
    received: 200000,
    quality_check: 190000,
    distributed: 150000,
  },
  {
    supplier: "Partner Supplier C",
    ordered: 330000,
    received: 0,
    quality_check: 0,
    distributed: 0,
  },
];

const awarenessActivitiesData = [
  { month: "Month 3", camps: 45, participants: 12500, cups_distributed: 8900 },
  { month: "Month 4", camps: 72, participants: 18600, cups_distributed: 14200 },
  { month: "Month 5", camps: 89, participants: 23400, cups_distributed: 19800 },
  { month: "Month 6", camps: 95, participants: 26800, cups_distributed: 22500 },
  { month: "Month 7", camps: 68, participants: 19200, cups_distributed: 16800 },
];

const digitalPlatformMetrics = [
  { week: "Week 1", downloads: 1250, registrations: 890, active_users: 560 },
  { week: "Week 2", downloads: 2100, registrations: 1450, active_users: 980 },
  { week: "Week 3", downloads: 3200, registrations: 2200, active_users: 1650 },
  { week: "Week 4", downloads: 4100, registrations: 2850, active_users: 2100 },
  { week: "Week 5", downloads: 4800, registrations: 3300, active_users: 2450 },
  { week: "Week 6", downloads: 5600, registrations: 3850, active_users: 2800 },
];

const beneficiaryTrainingData = [
  {
    category: "Direct Training",
    target: 400000,
    completed: 185000,
    in_progress: 85000,
    pending: 130000,
  },
  {
    category: "Digital Training",
    target: 300000,
    completed: 45000,
    in_progress: 125000,
    pending: 130000,
  },
  {
    category: "Peer Training",
    target: 500000,
    completed: 120000,
    in_progress: 180000,
    pending: 200000,
  },
  {
    category: "Follow-up Training",
    target: 280000,
    completed: 25000,
    in_progress: 55000,
    pending: 200000,
  },
];

const distributionChannelsData = [
  { name: "Mobile Vans", percentage: 45, count: 610000, color: "#10B981" },
  { name: "Health Centers", percentage: 25, count: 340000, color: "#06B6D4" },
  { name: "Community Camps", percentage: 20, count: 272000, color: "#8B5CF6" },
  { name: "Digital Platform", percentage: 10, count: 136000, color: "#F59E0B" },
];

const qualityAssuranceData = [
  { parameter: "Product Quality", target: 99, achieved: 97.8, variance: -1.2 },
  {
    parameter: "Packaging Integrity",
    target: 100,
    achieved: 99.2,
    variance: -0.8,
  },
  {
    parameter: "Delivery Timeline",
    target: 95,
    achieved: 92.5,
    variance: -2.5,
  },
  { parameter: "Training Quality", target: 90, achieved: 94.2, variance: 4.2 },
  {
    parameter: "Beneficiary Satisfaction",
    target: 85,
    achieved: 88.7,
    variance: 3.7,
  },
];

const procurementStatusBeneficiariesData = [
  {
    stage: "Ordered",
    beneficiaries: 920000,
    percentage: 100,
    status: "completed",
  },
  {
    stage: "Received",
    beneficiaries: 800000,
    percentage: 87,
    status: "completed",
  },
  {
    stage: "Quality Checked",
    beneficiaries: 750000,
    percentage: 81.5,
    status: "completed",
  },
  {
    stage: "Ready for Distribution",
    beneficiaries: 610000,
    percentage: 66.3,
    status: "in_progress",
  },
  {
    stage: "Distributed",
    beneficiaries: 465000,
    percentage: 50.5,
    status: "in_progress",
  },
  {
    stage: "Feedback Collected",
    beneficiaries: 285000,
    percentage: 31,
    status: "pending",
  },
];

const beneficiariesCupsPerDistrictData = [
  {
    district: "Bangalore Urban",
    cups_received: 95000,
    target: 138000,
    percentage: 68.8,
    population: 138000,
  },
  {
    district: "Bangalore Rural",
    cups_received: 51000,
    target: 84000,
    percentage: 60.7,
    population: 84000,
  },
  {
    district: "Mysore",
    cups_received: 74000,
    target: 96000,
    percentage: 77.1,
    population: 96000,
  },
  {
    district: "Mandya",
    cups_received: 35000,
    target: 54000,
    percentage: 64.8,
    population: 54000,
  },
  {
    district: "Hassan",
    cups_received: 82000,
    target: 105000,
    percentage: 78.1,
    population: 105000,
  },
  {
    district: "Tumkur",
    cups_received: 68000,
    target: 90000,
    percentage: 75.6,
    population: 90000,
  },
  {
    district: "Hubli",
    cups_received: 45000,
    target: 72000,
    percentage: 62.5,
    population: 72000,
  },
  {
    district: "Mangalore",
    cups_received: 38000,
    target: 65000,
    percentage: 58.5,
    population: 65000,
  },
  {
    district: "Belgaum",
    cups_received: 42000,
    target: 68000,
    percentage: 61.8,
    population: 68000,
  },
  {
    district: "Others",
    cups_received: 80000,
    target: 148000,
    percentage: 54.1,
    population: 148000,
  },
];

export default function Phase2Dashboard() {
  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Phase 2: Implementation & Distribution
          </h2>
          <p className="text-muted-foreground">
            Mobile van deployment, awareness camps, and menstrual cup
            distribution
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
        {/* Chart 1: Mobile Van Deployment & Coverage */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary" />
              Mobile Van Deployment & Coverage
              <Badge variant="secondary">12 Vans Active</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mobileVanDeploymentData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="region"
                  stroke="hsl(var(--muted-foreground))"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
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
                <Bar
                  yAxisId="left"
                  dataKey="vans"
                  fill="hsl(var(--primary))"
                  name="Vans Deployed"
                />
                <Bar
                  yAxisId="left"
                  dataKey="coverage"
                  fill="hsl(var(--success))"
                  name="Coverage %"
                />
                <Line
                  yAxisId="right"
                  dataKey="beneficiaries"
                  stroke="hsl(var(--info))"
                  name="Beneficiaries Reached"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: Procurement & Supply Chain Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-success" />
              Procurement Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={procurementStatusData} layout="horizontal">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="supplier"
                  type="category"
                  width={130}
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 10 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="ordered"
                  fill="hsl(var(--muted))"
                  name="Ordered"
                />
                <Bar
                  dataKey="received"
                  fill="hsl(var(--warning))"
                  name="Received"
                />
                <Bar
                  dataKey="quality_check"
                  fill="hsl(var(--info))"
                  name="Quality Checked"
                />
                <Bar
                  dataKey="distributed"
                  fill="hsl(var(--primary))"
                  name="Distributed"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 3: Awareness Activities Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-info" />
              Awareness Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={awarenessActivitiesData}>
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
                  dataKey="camps"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Camps Conducted"
                />
                <Area
                  type="monotone"
                  dataKey="participants"
                  stackId="2"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Participants"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 4: Digital Platform Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Digital Platform Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={digitalPlatformMetrics}>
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
                  dataKey="downloads"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="App Downloads"
                />
                <Line
                  type="monotone"
                  dataKey="registrations"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  name="User Registrations"
                />
                <Line
                  type="monotone"
                  dataKey="active_users"
                  stroke="hsl(var(--info))"
                  strokeWidth={2}
                  name="Active Users"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 5: Beneficiary Training Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Beneficiary Training Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {beneficiaryTrainingData.map((training) => (
                <div key={training.category} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-sm">
                      {training.category}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {training.completed.toLocaleString()} /{" "}
                      {training.target.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3">
                    <div className="flex h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-primary transition-all duration-300"
                        style={{
                          width: `${(training.completed / training.target) * 100}%`,
                        }}
                      />
                      <div
                        className="bg-warning transition-all duration-300"
                        style={{
                          width: `${(training.in_progress / training.target) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>
                      Completed:{" "}
                      {Math.round((training.completed / training.target) * 100)}
                      %
                    </span>
                    <span>
                      In Progress:{" "}
                      {Math.round(
                        (training.in_progress / training.target) * 100,
                      )}
                      %
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 6: Distribution Channels */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-warning" />
              Distribution Channels
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={distributionChannelsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="percentage"
                >
                  {distributionChannelsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name, props) => [
                    `${value}% (${props.payload.count.toLocaleString()} units)`,
                    props.payload.name,
                  ]}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 7: Quality Assurance Metrics */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Quality Assurance Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {qualityAssuranceData.map((metric) => (
                <div
                  key={metric.parameter}
                  className="p-4 bg-muted/30 rounded-lg"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-sm">
                      {metric.parameter}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">Target: {metric.target}%</span>
                      <Badge
                        variant={
                          metric.variance >= 0 ? "default" : "destructive"
                        }
                        className={
                          metric.variance >= 0
                            ? "bg-success/10 text-success"
                            : ""
                        }
                      >
                        {metric.variance >= 0 ? "+" : ""}
                        {metric.variance}%
                      </Badge>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mb-1">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        metric.achieved >= metric.target
                          ? "bg-success"
                          : "bg-warning"
                      }`}
                      style={{
                        width: `${Math.min((metric.achieved / metric.target) * 100, 100)}%`,
                      }}
                    />
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    Achieved: {metric.achieved}%
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 8: Procurement Status for Beneficiaries */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              Procurement Status - Beneficiaries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={procurementStatusBeneficiariesData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="stage"
                  stroke="hsl(var(--muted-foreground))"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name) => [
                    `${value.toLocaleString()} (${procurementStatusBeneficiariesData.find((d) => d.beneficiaries === value)?.percentage}%)`,
                    "Beneficiaries",
                  ]}
                />
                <Bar
                  dataKey="beneficiaries"
                  fill="hsl(var(--primary))"
                  name="Beneficiaries"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 9: Beneficiaries Received Cups Per District */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-success" />
              Cups Received by District
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={beneficiariesCupsPerDistrictData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="district"
                  stroke="hsl(var(--muted-foreground))"
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 10 }}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name) => [
                    value.toLocaleString(),
                    name === "cups_received" ? "Cups Received" : "Target",
                  ]}
                />
                <Legend />
                <Bar
                  dataKey="cups_received"
                  fill="hsl(var(--success))"
                  name="Cups Received"
                />
                <Bar dataKey="target" fill="hsl(var(--muted))" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
