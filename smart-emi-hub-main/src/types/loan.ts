export interface Loan {
  id: string;
  name: string;
  amount: number;
  interestRate: number;
  tenureMonths: number;
  startDate: string;
  monthlyEMI: number;
  totalInterest: number;
  totalAmount: number;
  createdAt: string;
}

export interface AmortizationEntry {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  date: string;
}

export interface LoanFormData {
  name: string;
  amount: string;
  interestRate: string;
  tenureMonths: string;
  startDate: string;
}
