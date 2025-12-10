'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockTransactions, incomeCategories, expenseCategories } from '@/lib/data';
import type { Transaction, Category } from '@/types';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export default function RecentTransactions() {
  const allCategories = [...incomeCategories, ...expenseCategories];

  const getCategoryDetails = (
    transaction: Transaction
  ): { label: string; Icon: React.ElementType } => {
    const category = allCategories.find((c) => c.value === transaction.category);
    return {
      label: category?.label || 'Lainnya',
      Icon: category?.icon || ArrowUpRight,
    };
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaksi Terbaru</CardTitle>
        <CardDescription>Daftar 5 transaksi terakhir Anda.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Kategori</TableHead>
              <TableHead className="text-right">Jumlah</TableHead>
              <TableHead className="text-right hidden sm:table-cell">Tanggal</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTransactions.slice(0, 5).map((transaction) => {
              const { label, Icon } = getCategoryDetails(transaction);
              const isIncome = transaction.type === 'income';

              return (
                <TableRow key={transaction.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                       <div className={`rounded-full p-2 ${isIncome ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}`}>
                         {isIncome ? <ArrowUpRight className="h-4 w-4 text-green-500" /> : <ArrowDownLeft className="h-4 w-4 text-red-500" />}
                       </div>
                      <div>
                        <div className="font-medium">{label}</div>
                        <div className="text-sm text-muted-foreground hidden sm:block">{transaction.description}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className={`text-right font-medium ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {isIncome ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </TableCell>
                   <TableCell className="text-right hidden sm:table-cell text-muted-foreground">
                    {format(new Date(transaction.date), 'd MMM yyyy', { locale: id })}
                   </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
