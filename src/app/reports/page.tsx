import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Construction } from 'lucide-react';

export default function ReportsPage() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Laporan Keuangan</h2>
          <p className="text-muted-foreground">
            Analisis mendalam tentang kondisi keuangan Anda.
          </p>
        </div>
        
        <Card className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed shadow-sm min-h-[400px]">
            <div className="flex flex-col items-center gap-2 text-center">
                <Construction className="h-12 w-12 text-muted-foreground" />
                <h3 className="text-2xl font-bold tracking-tight">
                Segera Hadir
                </h3>
                <p className="text-sm text-muted-foreground">
                Halaman laporan terperinci sedang dalam pengembangan.
                </p>
            </div>
        </Card>
      </div>
    </AppLayout>
  );
}
