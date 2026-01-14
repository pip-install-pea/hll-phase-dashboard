import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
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
  FileText,
  Users,
  Target,
  CheckCircle,
  Download,
  RefreshCw,
  Activity,
} from "lucide-react";

// Sample data for Phase 1 - Planning & Preparation
const surveyProgressData = [
  { division: "Bangalore Urban", target: 100, completed: 85, pending: 15 },
  { division: "Bangalore Rural", target: 100, completed: 72, pending: 28 },
  { division: "Mysore", target: 100, completed: 90, pending: 10 },
  { division: "Mandya", target: 100, completed: 65, pending: 35 },
  { division: "Hassan", target: 100, completed: 78, pending: 22 },
  { division: "Tumkur", target: 100, completed: 82, pending: 18 },
];

const iecMaterialStatus = [
  { material: "Posters", status: "Completed", progress: 100, target: 5000 },
  { material: "Brochures", status: "In Progress", progress: 75, target: 10000 },
  { material: "Videos", status: "In Progress", progress: 60, target: 12 },
  { material: "Audio Clips", status: "Pending", progress: 25, target: 8 },
  { material: "Banners", status: "Completed", progress: 100, target: 500 },
];

const trainingPlanData = [
  {
    role: "Master Trainers",
    planned: 50,
    completed: 35,
    inProgress: 10,
    pending: 5,
  },
  {
    role: "Field Coordinators",
    planned: 200,
    completed: 120,
    inProgress: 45,
    pending: 35,
  },
  {
    role: "Community Workers",
    planned: 500,
    completed: 0,
    inProgress: 0,
    pending: 500,
  },
  {
    role: "Medical Staff",
    planned: 100,
    completed: 60,
    inProgress: 25,
    pending: 15,
  },
];

const beneficiaryMappingData = [
  {
    region: "Bangalore",
    identified: 185000,
    verified: 140000,
    registered: 95000,
  },
  { region: "Mysore", identified: 145000, verified: 110000, registered: 75000 },
  { region: "Hubli", identified: 125000, verified: 95000, registered: 65000 },
  {
    region: "Mangalore",
    identified: 95000,
    verified: 75000,
    registered: 50000,
  },
  { region: "Belgaum", identified: 115000, verified: 85000, registered: 60000 },
  {
    region: "Others",
    identified: 255000,
    verified: 195000,
    registered: 135000,
  },
];

const milestoneProgress = [
  {
    milestone: "Project Kick-off",
    planned: "Month 1 Week 1",
    actual: "Month 1 Week 1",
    status: "Completed",
  },
  {
    milestone: "Baseline Survey Design",
    planned: "Month 1 Week 2",
    actual: "Month 1 Week 2",
    status: "Completed",
  },
  {
    milestone: "Survey Implementation",
    planned: "Month 1 Week 3-4",
    actual: "Month 1 Week 3",
    status: "In Progress",
  },
  {
    milestone: "IEC Material Development",
    planned: "Month 1-2",
    actual: "Month 1 Week 4",
    status: "In Progress",
  },
  {
    milestone: "Training Module Preparation",
    planned: "Month 2 Week 1-2",
    actual: "Not Started",
    status: "Pending",
  },
  {
    milestone: "Stakeholder Mapping",
    planned: "Month 2 Week 3",
    actual: "Not Started",
    status: "Pending",
  },
];

const budgetUtilizationData = [
  {
    category: "Baseline Survey",
    allocated: 2500000,
    utilized: 1750000,
    percentage: 70,
  },
  {
    category: "IEC Material Development",
    allocated: 5000000,
    utilized: 3250000,
    percentage: 65,
  },
  {
    category: "Training Preparation",
    allocated: 1500000,
    utilized: 450000,
    percentage: 30,
  },
  {
    category: "Project Management",
    allocated: 1000000,
    utilized: 600000,
    percentage: 60,
  },
];

// New data for enhanced visualizations
const iecMaterialDistributionPieData = [
  { name: "Posters", value: 5000, color: "#10B981" },
  { name: "Brochures", value: 7500, color: "#06B6D4" },
  { name: "Videos", value: 7, color: "#8B5CF6" },
  { name: "Audio Clips", value: 2, color: "#F59E0B" },
  { name: "Banners", value: 500, color: "#EF4444" },
];

const progressTimelineData = [
  { week: "Week 1", planning: 15, survey: 0, iec: 0, training: 0 },
  { week: "Week 2", planning: 35, survey: 10, iec: 5, training: 0 },
  { week: "Week 3", planning: 60, survey: 25, iec: 15, training: 5 },
  { week: "Week 4", planning: 85, survey: 45, iec: 35, training: 15 },
  { week: "Week 5", planning: 100, survey: 60, iec: 55, training: 25 },
  { week: "Week 6", planning: 100, survey: 65, iec: 68, training: 35 },
];

const resourceAllocationData = [
  { month: "Month 1", personnel: 45, materials: 20, technology: 15, logistics: 10 },
  { month: "Month 1.5", personnel: 58, materials: 35, technology: 25, logistics: 18 },
  { month: "Month 2", personnel: 72, materials: 52, technology: 38, logistics: 28 },
];

const stakeholderEngagementData = [
  { stakeholder: "Govt Officials", meetings: 12, engagement: 85 },
  { stakeholder: "NGO Partners", meetings: 18, engagement: 92 },
  { stakeholder: "Community Leaders", meetings: 25, engagement: 78 },
  { stakeholder: "Health Workers", meetings: 32, engagement: 88 },
  { stakeholder: "Construction Unions", meetings: 15, engagement: 72 },
];

const districtSurveyDetailData = [
  { district: "Bangalore Urban", completed: 85, pending: 15, target: 138000 },
  { district: "Bangalore Rural", completed: 72, pending: 28, target: 84000 },
  { district: "Mysore", completed: 90, pending: 10, target: 96000 },
  { district: "Mandya", completed: 65, pending: 35, target: 54000 },
  { district: "Hassan", completed: 78, pending: 22, target: 105000 },
  { district: "Tumkur", completed: 82, pending: 18, target: 90000 },
];

export default function Phase1Dashboard() {
  // Chart customization states
  const [surveyXAxis, setSurveyXAxis] = useState("division");
  const [surveyYAxis, setSurveyYAxis] = useState("completed");

  const [mappingXAxis, setMappingXAxis] = useState("region");
  const [mappingYAxis, setMappingYAxis] = useState("registered");

  // Available axis options for different charts
  const surveyAxisOptions = [
    { value: "division", label: "Division" },
    { value: "completed", label: "Completed %" },
    { value: "pending", label: "Pending %" },
    { value: "target", label: "Target" },
  ];

  const mappingAxisOptions = [
    { value: "region", label: "Region" },
    { value: "identified", label: "Identified" },
    { value: "verified", label: "Verified" },
    { value: "registered", label: "Registered" },
  ];

  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Phase 1: Planning & Preparation
          </h2>
          <p className="text-muted-foreground">
            Baseline survey, IEC material development, and training preparation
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
        {/* Chart 1: Baseline Survey Progress by Division */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Baseline Survey Progress by Division
              <Badge variant="secondary">65% Complete</Badge>
            </CardTitle>
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">X-Axis:</span>
                <Select value={surveyXAxis} onValueChange={setSurveyXAxis}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {surveyAxisOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Y-Axis:</span>
                <Select value={surveyYAxis} onValueChange={setSurveyYAxis}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {surveyAxisOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={surveyProgressData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey={surveyXAxis}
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
                  dataKey={surveyYAxis}
                  fill="hsl(var(--primary))"
                  name={
                    surveyAxisOptions.find((opt) => opt.value === surveyYAxis)
                      ?.label || "Value"
                  }
                />
                {surveyYAxis !== "pending" && (
                  <Bar
                    dataKey="pending"
                    fill="hsl(var(--muted))"
                    name="Pending %"
                  />
                )}
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: IEC Material Development Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-success" />
              IEC Material Development
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {iecMaterialStatus.map((material) => (
                <div key={material.material} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-sm">
                      {material.material}
                    </span>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          material.status === "Completed"
                            ? "default"
                            : material.status === "In Progress"
                              ? "secondary"
                              : "outline"
                        }
                        className={
                          material.status === "Completed"
                            ? "bg-success/10 text-success"
                            : ""
                        }
                      >
                        {material.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {material.progress}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${material.progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Target: {material.target.toLocaleString()} units
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 3: Training Plan Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-info" />
              Training Plan Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={trainingPlanData} layout="horizontal">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  dataKey="role"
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
                <Bar
                  dataKey="completed"
                  fill="hsl(var(--success))"
                  name="Completed"
                />
                <Bar
                  dataKey="inProgress"
                  fill="hsl(var(--warning))"
                  name="In Progress"
                />
                <Bar
                  dataKey="pending"
                  fill="hsl(var(--muted))"
                  name="Pending"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 4: Beneficiary Mapping Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Beneficiary Mapping Progress</CardTitle>
            <div className="flex gap-4 mt-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">X-Axis:</span>
                <Select value={mappingXAxis} onValueChange={setMappingXAxis}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mappingAxisOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Y-Axis:</span>
                <Select value={mappingYAxis} onValueChange={setMappingYAxis}>
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mappingAxisOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={beneficiaryMappingData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey={mappingXAxis}
                  stroke="hsl(var(--muted-foreground))"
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
                <Area
                  type="monotone"
                  dataKey={mappingYAxis}
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name={
                    mappingAxisOptions.find((opt) => opt.value === mappingYAxis)
                      ?.label || "Value"
                  }
                />
                <Area
                  type="monotone"
                  dataKey="verified"
                  stackId="2"
                  stroke="hsl(var(--warning))"
                  fill="hsl(var(--warning))"
                  fillOpacity={0.6}
                  name="Verified"
                />
                <Area
                  type="monotone"
                  dataKey="registered"
                  stackId="3"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Registered"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 5: Milestone Progress Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              Milestone Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {milestoneProgress.map((milestone, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{milestone.milestone}</p>
                    <p className="text-xs text-muted-foreground">
                      Planned: {milestone.planned} | Actual: {milestone.actual}
                    </p>
                  </div>
                  <Badge
                    variant={
                      milestone.status === "Completed"
                        ? "default"
                        : milestone.status === "In Progress"
                          ? "secondary"
                          : "outline"
                    }
                    className={
                      milestone.status === "Completed"
                        ? "bg-success/10 text-success"
                        : ""
                    }
                  >
                    {milestone.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 6: Budget Utilization */}
        <Card>
          <CardHeader>
            <CardTitle>Budget Utilization - Phase 1</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={budgetUtilizationData}>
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
                />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value, name) => [
                    `₹${value.toLocaleString()}`,
                    name === "allocated" ? "Allocated" : "Utilized",
                  ]}
                />
                <Legend />
                <Bar
                  dataKey="allocated"
                  fill="hsl(var(--muted))"
                  name="Allocated"
                />
                <Bar
                  dataKey="utilized"
                  fill="hsl(var(--primary))"
                  name="Utilized"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 7: IEC Material Distribution Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5 text-warning" />
              IEC Material Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={iecMaterialDistributionPieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {iecMaterialDistributionPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => [
                    `${value.toLocaleString()} units`,
                    "Quantity",
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 8: Phase 1 Progress Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              Progress Timeline - All Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={progressTimelineData}>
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
                  dataKey="planning"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  name="Planning"
                />
                <Line
                  type="monotone"
                  dataKey="survey"
                  stroke="hsl(var(--success))"
                  strokeWidth={2}
                  name="Survey"
                />
                <Line
                  type="monotone"
                  dataKey="iec"
                  stroke="hsl(var(--warning))"
                  strokeWidth={2}
                  name="IEC Development"
                />
                <Line
                  type="monotone"
                  dataKey="training"
                  stroke="hsl(var(--info))"
                  strokeWidth={2}
                  name="Training Prep"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 9: Resource Allocation Over Time */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-info" />
              Resource Allocation Timeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={resourceAllocationData}>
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
                  dataKey="personnel"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.8}
                  name="Personnel"
                />
                <Area
                  type="monotone"
                  dataKey="materials"
                  stackId="1"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.8}
                  name="Materials"
                />
                <Area
                  type="monotone"
                  dataKey="technology"
                  stackId="1"
                  stroke="hsl(var(--warning))"
                  fill="hsl(var(--warning))"
                  fillOpacity={0.8}
                  name="Technology"
                />
                <Area
                  type="monotone"
                  dataKey="logistics"
                  stackId="1"
                  stroke="hsl(var(--info))"
                  fill="hsl(var(--info))"
                  fillOpacity={0.8}
                  name="Logistics"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 10: Stakeholder Engagement Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-success" />
              Stakeholder Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stakeholderEngagementData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="stakeholder"
                  stroke="hsl(var(--muted-foreground))"
                  angle={-45}
                  textAnchor="end"
                  height={90}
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
                  dataKey="meetings"
                  fill="hsl(var(--primary))"
                  name="Meetings Held"
                />
                <Bar
                  dataKey="engagement"
                  fill="hsl(var(--success))"
                  name="Engagement Score"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 11: District-wise Survey Completion Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              District Survey Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={districtSurveyDetailData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="district"
                  stroke="hsl(var(--muted-foreground))"
                  angle={-45}
                  textAnchor="end"
                  height={90}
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
                    `${value}%`,
                    name === "completed" ? "Completed" : "Pending",
                  ]}
                />
                <Legend />
                <Bar
                  dataKey="completed"
                  fill="hsl(var(--success))"
                  name="Completed %"
                />
                <Bar
                  dataKey="pending"
                  fill="hsl(var(--muted))"
                  name="Pending %"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
