import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator } from "lucide-react";
import { LoanFormData } from "@/types/loan";
import { toast } from "sonner";
import { motion } from "framer-motion";

interface LoanFormProps {
  onSubmit: (data: LoanFormData) => void;
}

export const LoanForm = ({ onSubmit }: LoanFormProps) => {
  const [formData, setFormData] = useState<LoanFormData>({
    name: "",
    amount: "",
    interestRate: "",
    tenureMonths: "",
    startDate: new Date().toISOString().split("T")[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.amount || !formData.interestRate || !formData.tenureMonths) {
      toast.error("Please fill in all fields");
      return;
    }

    const amount = parseFloat(formData.amount);
    const rate = parseFloat(formData.interestRate);
    const tenure = parseInt(formData.tenureMonths);

    if (amount <= 0 || rate < 0 || tenure <= 0) {
      toast.error("Please enter valid values");
      return;
    }

    onSubmit(formData);
    setFormData({
      name: "",
      amount: "",
      interestRate: "",
      tenureMonths: "",
      startDate: new Date().toISOString().split("T")[0],
    });
    toast.success("Loan added successfully!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="w-full glass-card border-0">
        <CardHeader>
          <div className="flex items-center gap-2">
            <motion.div 
              className="p-2 bg-primary/10 rounded-lg"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Calculator className="h-5 w-5 text-primary" />
            </motion.div>
            <div>
              <CardTitle>Add New Loan</CardTitle>
              <CardDescription>Calculate and track your EMI payments</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <motion.div 
              className="space-y-2"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Label htmlFor="name">Loan Name</Label>
              <Input
                id="name"
                placeholder="e.g., Home Loan, Car Loan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/20"
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div 
                className="space-y-2"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Label htmlFor="amount">Loan Amount (₹)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="500000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/20"
                />
              </motion.div>

              <motion.div 
                className="space-y-2"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Label htmlFor="interestRate">Interest Rate (%)</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  placeholder="8.5"
                  value={formData.interestRate}
                  onChange={(e) => setFormData({ ...formData, interestRate: e.target.value })}
                  className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/20"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.div 
                className="space-y-2"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Label htmlFor="tenure">Tenure (Months)</Label>
                <Input
                  id="tenure"
                  type="number"
                  placeholder="60"
                  value={formData.tenureMonths}
                  onChange={(e) => setFormData({ ...formData, tenureMonths: e.target.value })}
                  className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/20"
                />
              </motion.div>

              <motion.div 
                className="space-y-2"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/20"
                />
              </motion.div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button type="submit" className="w-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/30">
                Calculate EMI
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
};
