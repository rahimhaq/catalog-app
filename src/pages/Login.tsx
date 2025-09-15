import type { FC } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate, useLocation } from 'react-router-dom';

const Login: FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Arahkan kembali ke halaman yang dituju sebelumnya, atau default ke dashboard
  const from = location.state?.from?.pathname || "/dashboard";

  // Fungsi untuk menangani proses login
  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault(); // Mencegah form refresh halaman
    // Di aplikasi nyata, Anda akan memvalidasi email & password di sini
    login(() => {
      navigate(from, { replace: true }); // Arahkan ke halaman tujuan setelah login
    });
  };

  return (
    <div className="flex justify-center pt-12">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>Anda harus login untuk mengakses halaman privat.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="user@example.com" required />
              </div>
              {/* Menambahkan Input Password */}
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" defaultValue="password123" required />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;