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
  FunnelChart,
  Funnel,
  LabelList,
} from "recharts";
import { Rocket, Globe, Star, Trophy, Download, RefreshCw } from "lucide-react";

// Sample data for Phase 3 charts
const growthData = [
  { month: "Jan", revenue: 45000, users: 5200, regions: 3 },
  { month: "Feb", revenue: 58000, users: 7800, regions: 4 },
  { month: "Mar", revenue: 72000, users: 9500, regions: 5 },
  { month: "Apr", revenue: 89000, users: 12300, regions: 6 },
  { month: "May", revenue: 105000, users: 15600, regions: 7 },
  { month: "Jun", revenue: 128000, users: 18900, regions: 8 },
];

const marketExpansionData = [
  { region: "North America", users: 12500, revenue: 185000, growth: 23 },
  { region: "Europe", users: 8900, revenue: 142000, growth: 18 },
  { region: "Asia Pacific", users: 15600, revenue: 98000, growth: 45 },
  { region: "Latin America", users: 4200, revenue: 56000, growth: 38 },
  { region: "Middle East", users: 2800, revenue: 34000, growth: 52 },
  { region: "Africa", users: 1900, revenue: 21000, growth: 67 },
];

const competitiveData = [
  {
    metric: "Market Share",
    us: 28,
    competitor1: 32,
    competitor2: 22,
    competitor3: 18,
  },
  {
    metric: "User Satisfaction",
    us: 4.6,
    competitor1: 4.2,
    competitor2: 3.9,
    competitor3: 4.1,
  },
  {
    metric: "Feature Completeness",
    us: 92,
    competitor1: 88,
    competitor2: 85,
    competitor3: 79,
  },
  {
    metric: "Pricing Competitiveness",
    us: 78,
    competitor1: 85,
    competitor2: 72,
    competitor3: 69,
  },
];

const innovationData = [
  { quarter: "Q1", features: 12, patents: 3, research: 15, adoption: 67 },
  { quarter: "Q2", features: 18, patents: 5, research: 22, adoption: 72 },
  { quarter: "Q3", features: 15, patents: 4, research: 18, adoption: 78 },
  { quarter: "Q4", features: 21, patents: 7, research: 25, adoption: 84 },
];

const sustainabilityData = [
  { name: "Carbon Neutral", value: 95, color: "#10B981" },
  { name: "Renewable Energy", value: 88, color: "#06B6D4" },
  { name: "Waste Reduction", value: 76, color: "#8B5CF6" },
  { name: "Water Conservation", value: 82, color: "#F59E0B" },
];

const partnershipData = [
  {
    partner: "Enterprise Partners",
    deals: 45,
    revenue: 2.8,
    satisfaction: 4.5,
  },
  {
    partner: "Technology Partners",
    deals: 23,
    revenue: 1.2,
    satisfaction: 4.3,
  },
  { partner: "Channel Partners", deals: 67, revenue: 3.6, satisfaction: 4.1 },
  {
    partner: "Strategic Alliances",
    deals: 12,
    revenue: 5.2,
    satisfaction: 4.8,
  },
  { partner: "Reseller Network", deals: 89, revenue: 2.1, satisfaction: 3.9 },
];

const futureProjectionsData = [
  { year: "2024", conservative: 180, realistic: 220, optimistic: 280 },
  { year: "2025", conservative: 240, realistic: 320, optimistic: 420 },
  { year: "2026", conservative: 310, realistic: 450, optimistic: 600 },
  { year: "2027", conservative: 380, realistic: 580, optimistic: 780 },
];

export default function Phase3Dashboard() {
  return (
    <div className="space-y-6">
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Phase 3: Growth & Innovation
          </h2>
          <p className="text-muted-foreground">
            Market expansion and innovation leadership metrics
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
        {/* Chart 1: Growth Trajectory */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Rocket className="w-5 h-5 text-primary" />
              Growth Trajectory
              <Badge variant="secondary">Accelerating</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={growthData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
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
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Revenue ($)"
                />
                <Bar
                  yAxisId="right"
                  dataKey="users"
                  fill="hsl(var(--success))"
                  name="New Users"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="regions"
                  stroke="hsl(var(--warning))"
                  strokeWidth={3}
                  name="Active Regions"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 2: Market Expansion */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-success" />
              Market Expansion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={marketExpansionData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="region"
                  stroke="hsl(var(--muted-foreground))"
                  tick={{ fontSize: 10 }}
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
                  dataKey="growth"
                  fill="hsl(var(--primary))"
                  name="Growth %"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 3: Competitive Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-warning" />
              Competitive Position
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {competitiveData.map((item) => (
                <div key={item.metric} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{item.metric}</span>
                    <span className="text-muted-foreground">
                      Our Score: {item.us}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${(item.us / Math.max(item.us, item.competitor1, item.competitor2, item.competitor3)) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="text-xs text-muted-foreground w-12 text-right">
                      #
                      {[
                        item.us,
                        item.competitor1,
                        item.competitor2,
                        item.competitor3,
                      ]
                        .sort((a, b) => b - a)
                        .indexOf(item.us) + 1}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 4: Innovation Pipeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-info" />
              Innovation Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={innovationData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis
                  dataKey="quarter"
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
                  dataKey="features"
                  stackId="1"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="New Features"
                />
                <Area
                  type="monotone"
                  dataKey="patents"
                  stackId="2"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Patent Applications"
                />
                <Area
                  type="monotone"
                  dataKey="research"
                  stackId="3"
                  stroke="hsl(var(--info))"
                  fill="hsl(var(--info))"
                  fillOpacity={0.6}
                  name="Research Projects"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chart 5: Sustainability Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Sustainability Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sustainabilityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sustainabilityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                  <LabelList
                    dataKey="value"
                    position="inside"
                    style={{ fontSize: "12px", fill: "#fff" }}
                  />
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

        {/* Chart 6: Partnership Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Partnership Ecosystem</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {partnershipData.map((partner) => (
                <div
                  key={partner.partner}
                  className="p-3 bg-muted/30 rounded-lg"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-sm">
                      {partner.partner}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {partner.satisfaction}/5.0 ⭐
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Deals: </span>
                      <span className="font-medium">{partner.deals}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Revenue: </span>
                      <span className="font-medium">${partner.revenue}M</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chart 7: Future Projections */}
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Future Growth Projections</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={futureProjectionsData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="hsl(var(--border))"
                />
                <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" />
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
                  dataKey="conservative"
                  stackId="1"
                  stroke="hsl(var(--muted-foreground))"
                  fill="hsl(var(--muted))"
                  fillOpacity={0.6}
                  name="Conservative ($M)"
                />
                <Area
                  type="monotone"
                  dataKey="realistic"
                  stackId="2"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.6}
                  name="Realistic ($M)"
                />
                <Area
                  type="monotone"
                  dataKey="optimistic"
                  stackId="3"
                  stroke="hsl(var(--success))"
                  fill="hsl(var(--success))"
                  fillOpacity={0.6}
                  name="Optimistic ($M)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
