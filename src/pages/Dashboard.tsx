import type { FC } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const Dashboard: FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(() => navigate('/')); // Arahkan ke halaman utama setelah logout
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Selamat datang kembali, Pengguna!</p>
        </div>
        <Button onClick={handleLogout} variant="destructive">
          Logout
        </Button>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle></CardTitle>
            <CardDescription>Private Area.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Informasi penting pengguna.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Aktivitas Terbaru</CardTitle>
            <CardDescription>Belum ada aktivitas yang tercatat.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Daftar aktivitas pengguna akan muncul di sini.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;