'use client';

import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockTransactions, expenseCategories } from '@/lib/data';

const COLORS = ['#3F51B5', '#03A9F4', '#4CAF50', '#FFC107', '#F44336', '#9C27B0'];

export default function CategorySpendPieChart() {
  const expenseData = expenseCategories.map((category) => ({
    name: category.label,
    value: mockTransactions
      .filter((t) => t.type === 'expense' && t.category === category.value)
      .reduce((sum, t) => sum + t.amount, 0),
  })).filter(item => item.value > 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sebaran Pengeluaran</CardTitle>
        <CardDescription>Distribusi pengeluaran berdasarkan kategori.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={expenseData}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              nameKey="name"
            >
              {expenseData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              formatter={(value: number) => new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
              }).format(value)}
            />
            <Legend wrapperStyle={{fontSize: '12px'}} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
