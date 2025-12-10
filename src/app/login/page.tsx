'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth } from '@/hooks/use-auth';
import { Icons } from '@/components/icons';

export default function LoginPage() {
  const { login, user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push('/');
    }
  }, [user, router]);

  const handleLogin = () => {
    login();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm mx-4">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Icons.logo className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl">Selamat Datang di FinTrack</CardTitle>
          <CardDescription>
            Masuk untuk mulai mengelola keuangan Anda.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <Button onClick={handleLogin} disabled={loading} className="w-full">
              {loading ? 'Memuat...' : (
                <>
                  <svg role="img" viewBox="0 0 24 24" className="mr-2 h-4 w-4"><path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.3 1.63-4.5 1.63-5.4 0-9.75-4.5-9.75-9.75s4.35-9.75 9.75-9.75c3.03 0 5.16 1.22 6.38 2.38l2.5-2.5C19.98 2.9 16.7 1.5 12.48 1.5 5.8 1.5.5 6.6.5 13.25s5.3 11.75 11.98 11.75c3.5 0 6.3-1.2 8.4-3.4 2.2-2.2 2.8-5.2 2.8-8.48V10.92h-9.52z"></path></svg>
                  Masuk dengan Google
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
