"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { day: "Mon", present: 1150, absent: 84 },
  { day: "Tue", present: 1180, absent: 54 },
  { day: "Wed", present: 1165, absent: 69 },
  { day: "Thu", present: 1190, absent: 44 },
  { day: "Fri", present: 1140, absent: 94 },
]

const chartConfig = {
  present: {
    label: "Present",
    color: "hsl(var(--success))",
  },
  absent: {
    label: "Absent",
    color: "hsl(var(--destructive))",
  },
}

export function AttendanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Attendance</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis dataKey="day" className="text-xs" />
            <YAxis className="text-xs" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="present" fill="var(--color-present)" radius={[4, 4, 0, 0]} />
            <Bar dataKey="absent" fill="var(--color-absent)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
