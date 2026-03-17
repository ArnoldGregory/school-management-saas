"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { month: "Jan", students: 980 },
  { month: "Feb", students: 1020 },
  { month: "Mar", students: 1050 },
  { month: "Apr", students: 1100 },
  { month: "May", students: 1150 },
  { month: "Jun", students: 1234 },
]

const chartConfig = {
  students: {
    label: "Students",
    color: "hsl(var(--primary))",
  },
}

export function EnrollmentChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Enrollment Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="month" className="text-xs" />
            <YAxis className="text-xs" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type="monotone"
              dataKey="students"
              stroke="var(--color-students)"
              fill="var(--color-students)"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
