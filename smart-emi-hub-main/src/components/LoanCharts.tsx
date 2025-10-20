import { Loan } from "@/types/loan";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { generateAmortizationSchedule, formatCurrency } from "@/utils/emiCalculator";
import { BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { motion } from "framer-motion";

interface LoanChartsProps {
  loan: Loan;
}

export const LoanCharts = ({ loan }: LoanChartsProps) => {
  const schedule = generateAmortizationSchedule(loan);

  const pieData = [
    { name: "Principal", value: loan.amount, color: "hsl(var(--chart-1))" },
    { name: "Interest", value: loan.totalInterest, color: "hsl(var(--chart-4))" },
  ];

  const lineData = schedule
    .filter((_, index) => index % Math.ceil(schedule.length / 12) === 0 || index === schedule.length - 1)
    .map((entry) => ({
      month: `M${entry.month}`,
      principal: entry.principal,
      interest: entry.interest,
      balance: entry.balance,
    }));

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="glass-card border-0 overflow-hidden group">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <CardHeader className="relative z-10">
            <div className="flex items-center gap-2">
              <motion.div 
                className="p-2 bg-primary/10 rounded-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <PieChartIcon className="h-5 w-5 text-primary" />
              </motion.div>
              <div>
                <CardTitle>Payment Breakdown</CardTitle>
                <CardDescription>Principal vs Interest distribution</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${formatCurrency(entry.value)}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="glass-card border-0 overflow-hidden group">
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
          <CardHeader className="relative z-10">
            <div className="flex items-center gap-2">
              <motion.div 
                className="p-2 bg-accent/10 rounded-lg"
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <BarChart3 className="h-5 w-5 text-accent" />
              </motion.div>
              <div>
                <CardTitle>Payment Evolution</CardTitle>
                <CardDescription>Monthly payment components over time</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="principal"
                    stroke="hsl(var(--chart-3))"
                    strokeWidth={2}
                    name="Principal"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="interest"
                    stroke="hsl(var(--chart-4))"
                    strokeWidth={2}
                    name="Interest"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};
