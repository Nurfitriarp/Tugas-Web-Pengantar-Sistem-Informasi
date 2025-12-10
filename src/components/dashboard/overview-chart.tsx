'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const data = [
  { name: 'Jan', pemasukan: 4000, pengeluaran: 2400 },
  { name: 'Feb', pemasukan: 3000, pengeluaran: 1398 },
  { name: 'Mar', pemasukan: 5000, pengeluaran: 3800 },
  { name: 'Apr', pemasukan: 2780, pengeluaran: 3908 },
  { name: 'Mei', pemasukan: 1890, pengeluaran: 4800 },
  { name: 'Jun', pemasukan: 2390, pengeluaran: 3800 },
  { name: 'Jul', pemasukan: 3490, pengeluaran: 4300 },
];

export default function OverviewChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ringkasan</CardTitle>
        <CardDescription>Pemasukan vs Pengeluaran 6 bulan terakhir.</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <XAxis
              dataKey="name"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `Rp${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))' }}
            />
            <Legend iconSize={10} />
            <Bar dataKey="pemasukan" fill="hsl(var(--chart-1))" name="Pemasukan" radius={[4, 4, 0, 0]} />
            <Bar dataKey="pengeluaran" fill="hsl(var(--chart-2))" name="Pengeluaran" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
