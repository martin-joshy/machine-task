import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table"
import type { MonthlySummary as MonthlySummaryType } from "@/lib/api"

interface MonthlySummaryProps {
  summary: MonthlySummaryType | null
}

const COLORS = ["#f97316", "#3b82f6", "#ec4899", "#ef4444", "#a855f7", "#6b7280"]

export function MonthlySummary({ summary }: MonthlySummaryProps) {
  if (!summary) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Monthly Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">Loading...</p>
        </CardContent>
      </Card>
    )
  }

  const chartData = summary.breakdown.map((item) => ({
    name: item.category,
    value: parseFloat(item.total),
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Monthly Summary — {summary.month}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl font-bold">
              ₹{parseFloat(summary.total).toFixed(2)}
            </div>
            <div className="text-sm text-muted-foreground">Total spent</div>
            {chartData.length > 0 && (
              <div className="w-[200px] h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {chartData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `₹${Number(value).toFixed(2)}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="flex-1 w-full">
            <Table>
              <TableBody>
                {summary.breakdown.map((item, index) => (
                  <TableRow key={item.category}>
                    <TableCell className="flex items-center gap-2">
                      <span
                        className="inline-block size-3 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      {item.category}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ₹{parseFloat(item.total).toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-sm">
                      {summary.total !== "0"
                        ? ((parseFloat(item.total) / parseFloat(summary.total)) * 100).toFixed(1)
                        : "0.0"}%
                    </TableCell>
                  </TableRow>
                ))}
                {summary.breakdown.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                      No expenses this month
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
