import AppLayout from '@/components/layout/app-layout';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import StatsCards from '@/components/dashboard/stats-cards';
import OverviewChart from '@/components/dashboard/overview-chart';
import RecentTransactions from '@/components/dashboard/recent-transactions';
import CategorySpendPieChart from '@/components/dashboard/category-spend-pie-chart';
import { TransactionDialog } from '@/components/transactions/transaction-dialog';

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            <p className="text-muted-foreground">
              Berikut adalah ringkasan keuangan Anda bulan ini.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <TransactionDialog />
          </div>
        </div>

        <StatsCards />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
          <div className="lg:col-span-4">
            <OverviewChart />
          </div>
          <div className="lg:col-span-3">
            <CategorySpendPieChart />
          </div>
        </div>

        <div>
          <RecentTransactions />
        </div>
      </div>
    </AppLayout>
  );
}
