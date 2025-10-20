import { Loan } from "@/types/loan";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { generateAmortizationSchedule, formatCurrency } from "@/utils/emiCalculator";
import { FileText } from "lucide-react";

interface AmortizationTableProps {
  loan: Loan;
}

export const AmortizationTable = ({ loan }: AmortizationTableProps) => {
  const schedule = generateAmortizationSchedule(loan);

  return (
    <Card className="animate-slide-up">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-accent/10 rounded-lg">
            <FileText className="h-5 w-5 text-accent" />
          </div>
          <div>
            <CardTitle>Amortization Schedule</CardTitle>
            <CardDescription>Detailed payment breakdown for {loan.name}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border overflow-hidden">
          <div className="max-h-[500px] overflow-y-auto">
            <Table>
              <TableHeader className="bg-muted/50 sticky top-0">
                <TableRow>
                  <TableHead className="font-semibold">Month</TableHead>
                  <TableHead className="font-semibold">Date</TableHead>
                  <TableHead className="font-semibold text-right">EMI</TableHead>
                  <TableHead className="font-semibold text-right">Principal</TableHead>
                  <TableHead className="font-semibold text-right">Interest</TableHead>
                  <TableHead className="font-semibold text-right">Balance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schedule.map((entry) => (
                  <TableRow key={entry.month} className="hover:bg-muted/30">
                    <TableCell className="font-medium">{entry.month}</TableCell>
                    <TableCell className="text-muted-foreground">{entry.date}</TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(entry.payment)}
                    </TableCell>
                    <TableCell className="text-right text-success">
                      {formatCurrency(entry.principal)}
                    </TableCell>
                    <TableCell className="text-right text-warning">
                      {formatCurrency(entry.interest)}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(entry.balance)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
