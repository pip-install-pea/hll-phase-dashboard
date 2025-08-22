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
} from "recharts";
import {
  ClipboardCheck,
  Star,
  TrendingUp,
  AlertTriangle,
  Download,
  RefreshCw,
} from "lucide-react";

// Sample data for Phase 3 - Monitoring & Evaluation
const feedbackCollectionData = [
  {
    region: "Bangalore Urban",
    target: 138000,
    collected: 95000,
    response_rate: 69,
  },
  {
    region: "Bangalore Rural",
    target: 84000,
    collected: 51000,
    response_rate: 61,
  },
  { region: "Mysore", target: 96000, collected: 74000, response_rate: 77 },
  { region: "Mandya", target: 54000, collected: 35000, response_rate: 65 },
  { region: "Hassan", target: 105000, collected: 82000, response_rate: 78 },
  { region: "Tumkur", target: 90000, collected: 68000, response_rate: 76 },
];

const satisfactionMetrics = [
  { aspect: "Product Quality", score: 4.2, benchmark: 4.0 },
  { aspect: "Training Effectiveness", score: 4.5, benchmark: 4.0 },
  { aspect: "Distribution Process", score: 3.8, benchmark: 3.5 },
  { aspect: "Support Staff Behavior", score: 4.3, benchmark: 4.0 },
  { aspect: "Overall Experience", score: 4.1, benchmark: 3.8 },
  { aspect: "Recommendation Likelihood", score: 4.4, benchmark: 4.0 },
];

const usageAdoptionData = [
  {
    month: "Month 6",
    trial_users: 285000,
    regular_users: 124000,
    discontinued: 45000,
  },
  {
    month: "Month 7",
    trial_users: 312000,
    regular_users: 165000,
    discontinued: 52000,
  },
  {
    month: "Month 8",
    trial_users: 345000,
    regular_users: 210000,
    discontinued: 48000,
  },
  {
    month: "Month 9",
    trial_users: 378000,
    regular_users: 265000,
    discontinued: 43000,
  },
];

const impactAssessmentData = [
  {
    indicator: "Menstrual Hygiene Knowledge",
    baseline: 45,
    midline: 78,
    endline: 89,
  },
  {
    indicator: "Safe Practices Adoption",
    baseline: 38,
    midline: 72,
    endline: 85,
  },
  { indicator: "Workplace Attendance", baseline: 72, midline: 85, endline: 92 },
  {
    indicator: "Healthcare Utilization",
    baseline: 28,
    midline: 45,
    endline: 67,
  },
  { indicator: "Economic Impact", baseline: 100, midline: 115, endline: 128 },
];

const challengesIdentifiedData = [
  {
    name: "Initial Hesitation",
    percentage: 35,
    severity: "Medium",
    resolved: 68,
  },
  { name: "Lack of Privacy", percentage: 28, severity: "High", resolved: 45 },
  { name: "Cultural Barriers", percentage: 22, severity: "High", resolved: 52 },
  { name: "Product Adaptation", percentage: 18, severity: "Low", resolved: 78 },
  {
    name: "Follow-up Support",
    percentage: 15,
    severity: "Medium",
    resolved: 85,
  },
];

const sustainabilityMetrics = [
  { parameter: "Long-term Usage Rate", target: 70, achieved: 74, variance: 4 },
  { parameter: "Peer Influence Score", target: 60, achieved: 68, variance: 8 },
  { parameter: "Health Improvement", target: 80, achieved: 82, variance: 2 },
  { parameter: "Economic Benefits", target: 65, achieved: 71, variance: 6 },
  { parameter: "Program Satisfaction", target: 75, achieved: 79, variance: 4 },
];

const costEffectivenessData = [
  {
    category: "Training Costs",
    budgeted: 15000000,
    actual: 13500000,
    beneficiaries: 920000,
    cost_per_beneficiary: 14.67,
  },
  {
    category: "Material Costs",
    budgeted: 45000000,
    actual: 42000000,
    beneficiaries: 920000,
    cost_per_beneficiary: 45.65,
  },
  {
    category: "Distribution Costs",
    budgeted: 12000000,
    actual: 11200000,
    beneficiaries: 920000,
    cost_per_beneficiary: 12.17,
  },
  {
    category: "Monitoring Costs",
    budgeted: 8000000,
    actual: 7800000,
    beneficiaries: 920000,
    cost_per_beneficiary: 8.48,
  },
];

const recommendationsData = [
  {
    category: "Program Design",
    priority: "High",
    recommendations: 12,
    implemented: 8,
    in_progress: 3,
    pending: 1,
  },
  {
    category: "Training Methodology",
    priority: "Medium",
    recommendations: 8,
    implemented: 6,
    in_progress: 2,
    pending: 0,
  },
  {
    category: "Distribution Strategy",
    priority: "High",
    recommendations: 10,
    implemented: 5,
    in_progress: 4,
    pending: 1,
  },
  {
    category: "Monitoring System",
    priority: "Low",
    recommendations: 6,
    implemented: 4,
    in_progress: 1,
    pending: 1,
  },
];

export default function Phase3Dashboard() {
  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Phase 3: Monitoring & Evaluation
          </h2>
          <p className="text-muted-foreground">
            Impact assessment, feedback collection, and program sustainability
            analysis
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Feedback Collection Progress */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-primary" />
              Feedback Collection Progress
              <Badge variant="secondary">70% Target Achievement</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={feedbackCollectionData}>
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
                  dataKey="target"
                  fill="hsl(var(--muted))"
                  name="Target Responses"
                />
                <Bar
                  dataKey="collected"
                  fill="hsl(var(--primary))"
                  name="Collected Responses"
                />
                <Line
                  dataKey="response_rate"
                  stroke="hsl(var(--success))"
                  name="Response Rate %"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: Satisfaction Metrics Radar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-success" />
              Satisfaction Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={satisfactionMetrics}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis
                  dataKey="aspect"
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 5]}
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                />
                <Radar
                  name="Actual Score"
                  dataKey="score"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Benchmark"
                  dataKey="benchmark"
                  stroke="hsl(var(--muted-foreground))"
                  fill="hsl(var(--muted))"
                  fillOpacity={0.1}
                  strokeWidth={1}
                  strokeDasharray="5 5"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 3: Usage Adoption Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-info" />
              Usage Adoption Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={usageAdoptionData}>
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
                  dataKey="trial_users"
                  stackId="1"
                  stroke="hsl(var(--warning))"
                  fill="hsl(var(--warning))"
                  fillOpacity={0.6}
                  name="Trial Users"
                />
                <Area
                  type="monotone"
                  dataKey="regular_users"
                  stackId="2"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Regular Users"
                />
                <Area
                  type="monotone"
                  dataKey="discontinued"
                  stackId="3"
                  stroke="hsl(var(--destructive))"
                  fill="hsl(var(--destructive))"
                  fillOpacity={0.6}
                  name="Discontinued"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 4: Impact Assessment */}
        <Card>
          <CardHeader>
            <CardTitle>Impact Assessment Results</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={impactAssessmentData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="indicator"
                  stroke="hsl(var(--muted-foreground))"
                  angle={-45}
                  textAnchor="end"
                  height={100}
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
                <Line
                  type="monotone"
                  dataKey="baseline"
                  stroke="hsl(var(--muted-foreground))"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Baseline"
                />
                <Line
                  type="monotone"
                  dataKey="midline"
                  stroke="hsl(var(--warning))"
                  strokeWidth={2}
                  name="Midline"
                />
                <Line
                  type="monotone"
                  dataKey="endline"
                  stroke="hsl(var(--success))"
                  strokeWidth={3}
                  name="Endline"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 5: Challenges Identified */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Challenges & Resolution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {challengesIdentifiedData.map((challenge) => (
                <div
                  key={challenge.name}
                  className="p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-sm">
                      {challenge.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          challenge.severity === "High"
                            ? "destructive"
                            : challenge.severity === "Medium"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {challenge.severity}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {challenge.percentage}% affected
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mb-1">
                    <div
                      className="bg-success h-2 rounded-full transition-all duration-300"
                      style={{ width: `${challenge.resolved}%` }}
                    />
                  </div>
                  <div className="text-right text-xs text-muted-foreground">
                    {challenge.resolved}% resolved
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 6: Sustainability Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Program Sustainability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sustainabilityMetrics.map((metric) => (
                <div
                  key={metric.parameter}
                  className="p-3 bg-muted/30 rounded-lg"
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
                        width: `${Math.min((metric.achieved / 100) * 100, 100)}%`,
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

        {/* Chart 7: Cost Effectiveness Analysis */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Cost Effectiveness Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={costEffectivenessData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="category"
                  stroke="hsl(var(--muted-foreground))"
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
                  formatter={(value, name) => [
                    name.includes("cost_per")
                      ? `₹${value}`
                      : `₹${value.toLocaleString()}`,
                    name === "budgeted"
                      ? "Budgeted"
                      : name === "actual"
                        ? "Actual"
                        : "Cost per Beneficiary",
                  ]}
                />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="budgeted"
                  fill="hsl(var(--muted))"
                  name="Budgeted Amount"
                />
                <Bar
                  yAxisId="left"
                  dataKey="actual"
                  fill="hsl(var(--primary))"
                  name="Actual Spent"
                />
                <Line
                  yAxisId="right"
                  dataKey="cost_per_beneficiary"
                  stroke="hsl(var(--warning))"
                  name="Cost per Beneficiary"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 8: Recommendations Implementation */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Recommendations Implementation Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommendationsData.map((rec) => (
                <div key={rec.category} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium text-sm">{rec.category}</h4>
                    <Badge
                      variant={
                        rec.priority === "High"
                          ? "destructive"
                          : rec.priority === "Medium"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {rec.priority}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Total Recommendations:</span>
                      <span className="font-medium">{rec.recommendations}</span>
                    </div>
                    <div className="flex justify-between text-xs text-success">
                      <span>Implemented:</span>
                      <span className="font-medium">{rec.implemented}</span>
                    </div>
                    <div className="flex justify-between text-xs text-warning">
                      <span>In Progress:</span>
                      <span className="font-medium">{rec.in_progress}</span>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Pending:</span>
                      <span className="font-medium">{rec.pending}</span>
                    </div>
                  </div>
                  <div className="mt-3 w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-success h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${(rec.implemented / rec.recommendations) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
