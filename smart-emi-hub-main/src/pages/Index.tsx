import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loan, LoanFormData } from "@/types/loan";
import { LoanForm } from "@/components/LoanForm";
import { LoanCard } from "@/components/LoanCard";
import { AmortizationTable } from "@/components/AmortizationTable";
import { LoanCharts } from "@/components/LoanCharts";
import { calculateEMI, calculateTotalInterest } from "@/utils/emiCalculator";
import { loansAPI, authAPI } from "@/utils/api";
import { Wallet, TrendingUp, LogOut } from "lucide-react";
import { toast } from "sonner";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { LoadingScreen } from "@/components/LoadingScreen";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const Index = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [selectedLoan, setSelectedLoan] = useState<Loan | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadLoans();
  }, []);

  const loadLoans = async () => {
    try {
      setIsLoading(true);
      const fetchedLoans = await loansAPI.getAll();
      
      const transformedLoans: Loan[] = fetchedLoans.map((loan: any) => ({
        id: loan.id.toString(),
        name: loan.loan_name,
        amount: parseFloat(loan.principal_amount),
        interestRate: parseFloat(loan.interest_rate),
        tenureMonths: loan.tenure_months,
        startDate: loan.start_date,
        monthlyEMI: parseFloat(loan.emi_amount),
        totalInterest: parseFloat(loan.emi_amount) * loan.tenure_months - parseFloat(loan.principal_amount),
        totalAmount: parseFloat(loan.emi_amount) * loan.tenure_months,
        createdAt: loan.created_at,
      }));
      
      setLoans(transformedLoans);
    } catch (error) {
      console.error('Error loading loans:', error);
      toast.error('Failed to load loans');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddLoan = async (formData: LoanFormData) => {
    try {
      const amount = parseFloat(formData.amount);
      const interestRate = parseFloat(formData.interestRate);
      const tenureMonths = parseInt(formData.tenureMonths);

      const monthlyEMI = calculateEMI(amount, interestRate, tenureMonths);
      const totalInterest = calculateTotalInterest(monthlyEMI, tenureMonths, amount);

      const savedLoan = await loansAPI.create({
        loan_name: formData.name,
        principal_amount: amount,
        interest_rate: interestRate,
        tenure_months: tenureMonths,
        start_date: formData.startDate,
        emi_amount: monthlyEMI,
      });

      const newLoan: Loan = {
        id: savedLoan.id.toString(),
        name: formData.name,
        amount,
        interestRate,
        tenureMonths,
        startDate: formData.startDate,
        monthlyEMI,
        totalInterest,
        totalAmount: amount + totalInterest,
        createdAt: new Date().toISOString(),
      };

      setLoans([...loans, newLoan]);
      setSelectedLoan(newLoan);
      toast.success('Loan added successfully');
    } catch (error) {
      console.error('Error adding loan:', error);
      toast.error('Failed to add loan');
    }
  };

  const handleDeleteLoan = async (id: string) => {
    try {
      await loansAPI.delete(id);
      setLoans(loans.filter((loan) => loan.id !== id));
      if (selectedLoan?.id === id) {
        setSelectedLoan(null);
      }
      toast.success("Loan deleted successfully");
    } catch (error) {
      console.error('Error deleting loan:', error);
      toast.error('Failed to delete loan');
    }
  };

  const handleLogout = () => {
    authAPI.logout();
    toast.success('Logged out successfully');
    navigate('/auth');
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>
      
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500">
        <AnimatedBackground />
        
        {/* Hero Section */}
        <header className="relative overflow-hidden border-b border-gray-200/20 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 animate-gradient" />
          <div className="container mx-auto px-4 py-12 md:py-20 relative">
            <motion.div 
              className="max-w-4xl mx-auto text-center space-y-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="flex justify-between items-center mb-6">
                <motion.div 
                  className="text-sm font-medium text-gray-600 dark:text-gray-300"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Welcome back! 👋
                </motion.div>
                <div className="flex gap-3">
                  <ThemeToggle />
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleLogout}
                    className="gap-2 border border-gray-200/30 backdrop-blur-sm hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </div>
              <motion.div 
                className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-md text-indigo-700 dark:text-indigo-200 text-sm font-semibold"
                whileHover={{ scale: 1.05, boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)" }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Wallet className="h-5 w-5" />
                <span>Smart Financial Planning</span>
              </motion.div>
              <motion.h1 
                className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 animate-gradient"
                style={{ backgroundSize: "200%" }}
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                EMI Tracker
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Simplify Your Loans, Empower Your Finances
              </motion.p>
              <motion.p 
                className="text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                Calculate, track, and visualize your loan EMIs with ease. Take control of your financial future with powerful tools and stunning insights.
              </motion.p>
            </motion.div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-12 md:py-16 relative">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Form */}
            <motion.div 
              className="lg:col-span-1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="p-6 rounded-2xl bg-gradient-to-br from-white/80 to-gray-100/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-lg shadow-lg">
                <LoanForm onSubmit={handleAddLoan} />
              </div>
            </motion.div>

            {/* Right Column - Loans & Details */}
            <div className="lg:col-span-2 space-y-8">
              {loans.length > 0 ? (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <motion.div
                        animate={{ rotate: [0, 15, -15, 0] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 2 }}
                      >
                        <TrendingUp className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                      </motion.div>
                      <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Your Loans</h2>
                      <motion.span 
                        className="ml-auto text-sm font-medium text-gray-600 dark:text-gray-300 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-sm"
                        whileHover={{ scale: 1.1, boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)" }}
                      >
                        {loans.length} {loans.length === 1 ? "loan" : "loans"}
                      </motion.span>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                      {loans.map((loan, index) => (
                        <motion.div
                          key={loan.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.15 }}
                          whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                        >
                          <LoanCard
                            loan={loan}
                            onDelete={handleDeleteLoan}
                            onSelect={setSelectedLoan}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {selectedLoan && (
                    <motion.div 
                      className="space-y-8"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-white/80 to-gray-100/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-lg shadow-lg">
                        <LoanCharts loan={selectedLoan} />
                      </div>
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-white/80 to-gray-100/80 dark:from-gray-800/80 dark:to-gray-900/80 backdrop-blur-lg shadow-lg">
                        <AmortizationTable loan={selectedLoan} />
                      </div>
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div 
                  className="flex flex-col items-center justify-center py-24 text-center bg-gradient-to-br from-white/80 to-gray-100/80 dark:from-gray-800/80 dark:to-gray-900/80 rounded-2xl backdrop-blur-lg shadow-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div 
                    className="p-5 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-md mb-6"
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    <Wallet className="h-14 w-14 text-indigo-600 dark:text-indigo-400" />
                  </motion.div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-3">No loans yet</h3>
                  <p className="text-gray-600 dark:text-gray-300 max-w-md">
                    Add your first loan to start tracking EMIs and visualizing your payment schedule
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200/20 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm mt-20">
          <div className="container mx-auto px-4 py-10 text-center text-sm text-gray-600 dark:text-gray-300">
            <p>Built with ❤️ using React, Tailwind CSS, and modern web technologies</p>
            <p className="mt-3">Empower your tomorrow — track every EMI today! 💡</p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Index;