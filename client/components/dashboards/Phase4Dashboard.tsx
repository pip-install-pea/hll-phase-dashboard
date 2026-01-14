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
  ComposedChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  Rocket,
  Globe,
  TrendingUp,
  Users,
  Building2,
  Download,
  RefreshCw,
  Award,
} from "lucide-react";

// Sample data for Phase 4 - Scalability & Future Expansion
const expansionTargetsData = [
  {
    region: "North Karnataka",
    current: 0,
    planned: 250000,
    timeline: "Year 2 Q1",
    status: "Planning",
  },
  {
    region: "Coastal Karnataka",
    current: 0,
    planned: 180000,
    timeline: "Year 2 Q2",
    status: "Planning",
  },
  {
    region: "Central Karnataka",
    current: 0,
    planned: 320000,
    timeline: "Year 2 Q3",
    status: "Assessment",
  },
  {
    region: "Other States",
    current: 0,
    planned: 450000,
    timeline: "Year 3",
    status: "Research",
  },
];

const scalabilityReadinessData = [
  { metric: "Infrastructure Capacity", score: 85, benchmark: 80 },
  { metric: "Supply Chain Readiness", score: 78, benchmark: 75 },
  { metric: "Human Resources", score: 72, benchmark: 70 },
  { metric: "Financial Sustainability", score: 88, benchmark: 85 },
  { metric: "Digital Platform Scalability", score: 92, benchmark: 90 },
  { metric: "Partnership Network", score: 75, benchmark: 70 },
];

const replicationModelData = [
  {
    component: "Training Programs",
    standardization: 95,
    documentation: 98,
    transferability: 92,
    cost_efficiency: 88,
  },
  {
    component: "Distribution Channels",
    standardization: 88,
    documentation: 90,
    transferability: 85,
    cost_efficiency: 82,
  },
  {
    component: "Digital Platform",
    standardization: 98,
    documentation: 95,
    transferability: 96,
    cost_efficiency: 94,
  },
  {
    component: "IEC Materials",
    standardization: 92,
    documentation: 94,
    transferability: 90,
    cost_efficiency: 86,
  },
  {
    component: "Monitoring System",
    standardization: 85,
    documentation: 88,
    transferability: 83,
    cost_efficiency: 80,
  },
];

const partnershipGrowthData = [
  {
    quarter: "Q1",
    ngos: 15,
    government: 8,
    private: 5,
    international: 2,
    total_reach: 920000,
  },
  {
    quarter: "Q2",
    ngos: 22,
    government: 12,
    private: 8,
    international: 3,
    total_reach: 1150000,
  },
  {
    quarter: "Q3",
    ngos: 28,
    government: 15,
    private: 12,
    international: 5,
    total_reach: 1380000,
  },
  {
    quarter: "Q4",
    ngos: 35,
    government: 18,
    private: 15,
    international: 6,
    total_reach: 1650000,
  },
];

const innovationInitiativesData = [
  { name: "AI-Powered Training", impact: 85, cost: 2500000, status: "Active" },
  {
    name: "Blockchain Tracking",
    impact: 72,
    cost: 3200000,
    status: "Pilot",
  },
  { name: "Mobile App V2", impact: 90, cost: 1800000, status: "Active" },
  {
    name: "Telemedicine Integration",
    impact: 78,
    cost: 4500000,
    status: "Planning",
  },
  {
    name: "Community Champions Network",
    impact: 88,
    cost: 1200000,
    status: "Active",
  },
];

const financialSustainabilityData = [
  {
    source: "Government Grants",
    year1: 45000000,
    year2: 38000000,
    year3: 30000000,
    percentage: 40,
  },
  {
    source: "Corporate Partnerships",
    year1: 15000000,
    year2: 25000000,
    year3: 35000000,
    percentage: 30,
  },
  {
    source: "International Donors",
    year1: 20000000,
    year2: 22000000,
    year3: 25000000,
    percentage: 22,
  },
  {
    source: "Social Enterprise",
    year1: 5000000,
    year2: 8000000,
    year3: 15000000,
    percentage: 13,
  },
];

const capacityBuildingData = [
  {
    month: "Month 10",
    trainers: 250,
    coordinators: 450,
    volunteers: 1200,
    cumulative: 1900,
  },
  {
    month: "Month 11",
    trainers: 320,
    coordinators: 580,
    volunteers: 1500,
    cumulative: 2400,
  },
  {
    month: "Month 12",
    trainers: 400,
    coordinators: 720,
    volunteers: 1850,
    cumulative: 2970,
  },
  {
    month: "Year 2 Q1",
    trainers: 500,
    coordinators: 900,
    volunteers: 2300,
    cumulative: 3700,
  },
];

const knowledgeTransferData = [
  {
    category: "Training Modules",
    created: 45,
    shared: 42,
    adopted: 38,
    impact_score: 4.5,
  },
  {
    category: "Best Practices",
    created: 32,
    shared: 30,
    adopted: 26,
    impact_score: 4.3,
  },
  {
    category: "Case Studies",
    created: 18,
    shared: 18,
    adopted: 15,
    impact_score: 4.7,
  },
  {
    category: "Technology Solutions",
    created: 12,
    shared: 10,
    adopted: 8,
    impact_score: 4.2,
  },
  {
    category: "Policy Briefs",
    created: 8,
    shared: 8,
    adopted: 6,
    impact_score: 4.6,
  },
];

const targetDemographicsExpansionData = [
  { demographic: "Construction Workers", current: 920000, color: "#10B981" },
  { demographic: "Factory Workers", potential: 650000, color: "#06B6D4" },
  { demographic: "Agricultural Workers", potential: 480000, color: "#8B5CF6" },
  { demographic: "Domestic Workers", potential: 320000, color: "#F59E0B" },
  { demographic: "Students & Youth", potential: 750000, color: "#EF4444" },
];

export default function Phase4Dashboard() {
  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Phase 4: Scalability & Future Expansion
          </h2>
          <p className="text-muted-foreground">
            Program replication, partnership expansion, and long-term
            sustainability planning
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Plan
          </Button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Geographic Expansion Targets */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Geographic Expansion Targets
              <Badge variant="secondary">1.2M Additional Beneficiaries</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expansionTargetsData.map((region) => (
                <div
                  key={region.region}
                  className="p-4 bg-muted/30 rounded-lg border border-border"
                >
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h4 className="font-medium text-sm">{region.region}</h4>
                      <p className="text-xs text-muted-foreground">
                        Timeline: {region.timeline}
                      </p>
                    </div>
                    <Badge
                      variant={
                        region.status === "Planning"
                          ? "default"
                          : region.status === "Assessment"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {region.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Current Coverage</p>
                      <p className="text-lg font-bold text-foreground">
                        {region.current.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Planned Target</p>
                      <p className="text-lg font-bold text-primary">
                        {region.planned.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 2: Scalability Readiness Assessment */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Rocket className="w-5 h-5 text-success" />
              Scalability Readiness
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scalabilityReadinessData.map((metric) => (
                <div key={metric.metric} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-sm">{metric.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        Target: {metric.benchmark}
                      </span>
                      <Badge
                        variant={
                          metric.score >= metric.benchmark
                            ? "default"
                            : "secondary"
                        }
                        className={
                          metric.score >= metric.benchmark
                            ? "bg-success/10 text-success"
                            : ""
                        }
                      >
                        {metric.score}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        metric.score >= metric.benchmark
                          ? "bg-success"
                          : "bg-warning"
                      }`}
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 3: Replication Model Components */}
        <Card>
          <CardHeader>
            <CardTitle>Replication Model Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={replicationModelData} layout="horizontal">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="component"
                  type="category"
                  width={120}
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
                  dataKey="standardization"
                  fill="hsl(var(--primary))"
                  name="Standardization"
                />
                <Bar
                  dataKey="documentation"
                  fill="hsl(var(--success))"
                  name="Documentation"
                />
                <Bar
                  dataKey="transferability"
                  fill="hsl(var(--info))"
                  name="Transferability"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 4: Partnership Growth Trajectory */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-info" />
              Partnership Ecosystem Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={partnershipGrowthData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis dataKey="quarter" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  yAxisId="left"
                  stroke="hsl(var(--muted-foreground))"
                  label={{
                    value: "Partners",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="hsl(var(--muted-foreground))"
                  label={{
                    value: "Total Reach",
                    angle: 90,
                    position: "insideRight",
                  }}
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
                  dataKey="ngos"
                  stackId="partners"
                  fill="hsl(var(--primary))"
                  name="NGOs"
                />
                <Bar
                  yAxisId="left"
                  dataKey="government"
                  stackId="partners"
                  fill="hsl(var(--success))"
                  name="Government"
                />
                <Bar
                  yAxisId="left"
                  dataKey="private"
                  stackId="partners"
                  fill="hsl(var(--info))"
                  name="Private Sector"
                />
                <Bar
                  yAxisId="left"
                  dataKey="international"
                  stackId="partners"
                  fill="hsl(var(--warning))"
                  name="International"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="total_reach"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  name="Total Reach"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 5: Innovation Initiatives */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-warning" />
              Innovation Initiatives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {innovationInitiativesData.map((initiative) => (
                <div
                  key={initiative.name}
                  className="p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-sm">
                      {initiative.name}
                    </span>
                    <Badge
                      variant={
                        initiative.status === "Active"
                          ? "default"
                          : initiative.status === "Pilot"
                            ? "secondary"
                            : "outline"
                      }
                      className={
                        initiative.status === "Active"
                          ? "bg-success/10 text-success"
                          : ""
                      }
                    >
                      {initiative.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Impact Score</p>
                      <p className="font-medium">{initiative.impact}/100</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Investment</p>
                      <p className="font-medium">
                        ₹{(initiative.cost / 1000000).toFixed(1)}M
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mt-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${initiative.impact}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 6: Financial Sustainability Model */}
        <Card>
          <CardHeader>
            <CardTitle>Financial Sustainability Projection</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={financialSustainabilityData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="source"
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
                  formatter={(value) => [`₹${(value / 1000000).toFixed(1)}M`]}
                />
                <Legend />
                <Bar dataKey="year1" fill="hsl(var(--muted))" name="Year 1" />
                <Bar
                  dataKey="year2"
                  fill="hsl(var(--warning))"
                  name="Year 2"
                />
                <Bar
                  dataKey="year3"
                  fill="hsl(var(--primary))"
                  name="Year 3"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 7: Capacity Building Progress */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Capacity Building & Human Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={capacityBuildingData}>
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
                  dataKey="trainers"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Master Trainers"
                />
                <Area
                  type="monotone"
                  dataKey="coordinators"
                  stackId="1"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Field Coordinators"
                />
                <Area
                  type="monotone"
                  dataKey="volunteers"
                  stackId="1"
                  stroke="hsl(var(--info))"
                  fill="hsl(var(--info))"
                  fillOpacity={0.6}
                  name="Community Volunteers"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 8: Knowledge Transfer & Documentation */}
        <Card>
          <CardHeader>
            <CardTitle>Knowledge Transfer Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={knowledgeTransferData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="category"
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
                />
                <Legend />
                <Bar
                  dataKey="created"
                  fill="hsl(var(--muted))"
                  name="Created"
                />
                <Bar
                  dataKey="shared"
                  fill="hsl(var(--warning))"
                  name="Shared"
                />
                <Bar
                  dataKey="adopted"
                  fill="hsl(var(--primary))"
                  name="Adopted"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 9: Target Demographics Expansion */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-success" />
              Demographic Expansion Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={targetDemographicsExpansionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="current"
                  label={(entry) => entry.demographic}
                >
                  {targetDemographicsExpansionData.map((entry, index) => (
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
                    `${props.payload.current ? props.payload.current.toLocaleString() : props.payload.potential.toLocaleString()} beneficiaries`,
                    props.payload.demographic,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Total Expansion Potential
                </p>
                <p className="text-2xl font-bold text-foreground">
                  3.12 Lakh+
                </p>
                <p className="text-xs text-muted-foreground">
                  Additional Beneficiaries
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
