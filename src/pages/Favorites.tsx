import type { FC } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const Favorites: FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Favorites</CardTitle>
        <CardDescription>
          Ini adalah halaman favorit yang privat. Hanya pengguna yang sudah login yang bisa melihat halaman ini.
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export default Favorites;