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
      </div>
    </div>
  );
}
