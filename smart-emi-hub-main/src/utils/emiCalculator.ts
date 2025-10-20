import { Loan, AmortizationEntry } from "@/types/loan";

export const calculateEMI = (
  principal: number,
  annualRate: number,
  tenureMonths: number
): number => {
  const monthlyRate = annualRate / 12 / 100;
  
  if (monthlyRate === 0) {
    return principal / tenureMonths;
  }
  
  const emi =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  
  return Math.round(emi * 100) / 100;
};

export const calculateTotalInterest = (
  emi: number,
  tenureMonths: number,
  principal: number
): number => {
  return Math.round((emi * tenureMonths - principal) * 100) / 100;
};

export const generateAmortizationSchedule = (
  loan: Loan
): AmortizationEntry[] => {
  const schedule: AmortizationEntry[] = [];
  let balance = loan.amount;
  const monthlyRate = loan.interestRate / 12 / 100;
  const startDate = new Date(loan.startDate);

  for (let month = 1; month <= loan.tenureMonths; month++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = loan.monthlyEMI - interestPayment;
    balance = Math.max(0, balance - principalPayment);

    const paymentDate = new Date(startDate);
    paymentDate.setMonth(paymentDate.getMonth() + month - 1);

    schedule.push({
      month,
      payment: Math.round(loan.monthlyEMI * 100) / 100,
      principal: Math.round(principalPayment * 100) / 100,
      interest: Math.round(interestPayment * 100) / 100,
      balance: Math.round(balance * 100) / 100,
      date: paymentDate.toISOString().split("T")[0],
    });
  }

  return schedule;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const exportToCSV = (loan: Loan, schedule: AmortizationEntry[]) => {
  const headers = [
    "Month",
    "Date",
    "EMI Payment",
    "Principal",
    "Interest",
    "Balance",
  ];
  
  const rows = schedule.map((entry) => [
    entry.month,
    entry.date,
    entry.payment,
    entry.principal,
    entry.interest,
    entry.balance,
  ]);

  const csvContent = [
    [`Loan: ${loan.name}`],
    [`Amount: ${formatCurrency(loan.amount)}`],
    [`Interest Rate: ${loan.interestRate}%`],
    [`Tenure: ${loan.tenureMonths} months`],
    [`Monthly EMI: ${formatCurrency(loan.monthlyEMI)}`],
    [],
    headers,
    ...rows,
  ]
    .map((row) => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${loan.name.replace(/\s+/g, "_")}_amortization.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
};
