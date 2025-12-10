import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import RecentTransactions from '@/components/dashboard/recent-transactions';
import { TransactionDialog } from '@/components/transactions/transaction-dialog';

export default function TransactionsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Riwayat Transaksi</h2>
            <p className="text-muted-foreground">
              Lihat dan kelola semua pemasukan dan pengeluaran Anda.
            </p>
          </div>
          <TransactionDialog />
        </div>
        
        {/* We can reuse the recent transactions component and just remove slice to show all */}
        <RecentTransactions />
      </div>
    </AppLayout>
  );
}
