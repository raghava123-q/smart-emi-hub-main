import { Loan } from "@/types/loan";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trash2, Download, TrendingUp, Calendar, Percent } from "lucide-react";
import { formatCurrency, generateAmortizationSchedule, exportToCSV } from "@/utils/emiCalculator";
import { motion } from "framer-motion";

interface LoanCardProps {
  loan: Loan;
  onDelete: (id: string) => void;
  onSelect: (loan: Loan) => void;
}

export const LoanCard = ({ loan, onDelete, onSelect }: LoanCardProps) => {
  const handleExport = () => {
    const schedule = generateAmortizationSchedule(loan);
    exportToCSV(loan, schedule);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Card 
        className="glass-card border-0 cursor-pointer overflow-hidden group" 
        onClick={() => onSelect(loan)}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        <CardHeader className="pb-3 relative z-10">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg">{loan.name}</CardTitle>
            <div className="flex gap-1">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hover:bg-primary/10 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleExport();
                  }}
                >
                  <Download className="h-4 w-4" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(loan.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              className="space-y-1"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <TrendingUp className="h-4 w-4" />
                <span>Principal</span>
              </div>
              <p className="text-xl font-bold">{formatCurrency(loan.amount)}</p>
            </motion.div>
            <motion.div 
              className="space-y-1"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Percent className="h-4 w-4" />
                <span>Interest</span>
              </div>
              <p className="text-xl font-bold">{loan.interestRate}%</p>
            </motion.div>
          </div>

          <div className="pt-3 border-t border-border/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Monthly EMI</span>
              <motion.span 
                className="text-2xl font-bold text-primary"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {formatCurrency(loan.monthlyEMI)}
              </motion.span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{loan.tenureMonths} months</span>
              </div>
              <span className="text-muted-foreground">
                Total: {formatCurrency(loan.totalAmount)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
