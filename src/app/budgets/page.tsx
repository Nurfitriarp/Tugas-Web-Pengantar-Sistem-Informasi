import AppLayout from '@/components/layout/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { mockBudgets, expenseCategories } from '@/lib/data';
import { PlusCircle } from 'lucide-react';

export default function BudgetsPage() {

    const getCategoryIcon = (categoryValue: string) => {
        const category = expenseCategories.find(c => c.value === categoryValue);
        return category ? <category.icon className="h-6 w-6 text-muted-foreground" /> : null;
    };
    
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          minimumFractionDigits: 0,
        }).format(amount);
      };

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Anggaran</h2>
            <p className="text-muted-foreground">
              Atur dan pantau anggaran bulanan Anda.
            </p>
          </div>
           <Button>
              <PlusCircle className="mr-2 h-4 w-4" /> Atur Anggaran
            </Button>
        </div>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockBudgets.map(budget => {
            const progress = (budget.spent / budget.amount) * 100;
            return (
              <Card key={budget.id}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium capitalize">{budget.category}</CardTitle>
                  {getCategoryIcon(budget.category)}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(budget.spent)}</div>
                  <p className="text-xs text-muted-foreground">
                    dari {formatCurrency(budget.amount)}
                  </p>
                  <Progress value={progress} className="mt-4" />
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </AppLayout>
  );
}
