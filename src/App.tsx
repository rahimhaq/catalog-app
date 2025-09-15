import { Routes, Route, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import PrivateRoute from './components/PrivateRoute';

// Import Halaman
import ProductCatalog from './pages/ProductCatalog';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import MovieGrid from './pages/MovieGrid';
import Favorites from './pages/Favorites';

function App() {
  return (
    <>
      <header className="bg-background border-b sticky top-0 z-50">
        <nav className="container mx-auto p-4 flex justify-between items-center">
          <Link to="/" className="font-bold text-lg">CatalogApp</Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild><Link to="/">Products</Link></Button>
            <Button variant="ghost" asChild><Link to="/movies">Movies</Link></Button>
            <Button variant="ghost" asChild><Link to="/dashboard">Dashboard</Link></Button>
            <Button variant="outline" asChild><Link to="/favorites">Favorites</Link></Button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto p-6">
        <Routes>
          {/* Rute Publik */}
          <Route path="/" element={<ProductCatalog />} />
          <Route path="/movies" element={<MovieGrid />} />
          <Route path="/login" element={<Login />} />

          {/* Rute Privat (dilindungi oleh PrivateRoute) */}
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/favorites" element={<PrivateRoute><Favorites /></PrivateRoute>} />
        </Routes>
      </main>
    </>
  );
}

export default App;