import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Card, CardContent } from '@/components/ui/card';

// Tipe untuk data film dari API
type Movie = {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
};

const MovieGrid: FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const apiKey = '9e672944b1b8799f7c04b5f62140b901'; // Ganti dengan API Key Anda dari TMDB

  useEffect(() => {
    // Fetch data film populer dari The Movie Database (TMDB) API
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching movies:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center">Loading movies...</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Popular Movies</h1>
      {/* Grid Movie dengan Styling Tailwind */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {movies.map((movie) => (
          <Card key={movie.id} className="group relative overflow-hidden border-0 shadow-lg transition-transform hover:-translate-y-2">
            <CardContent className="p-0">
              <img 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title} 
                className="w-full h-full object-cover" 
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <h3 className="text-white font-bold truncate">{movie.title}</h3>
                <p className="text-white/80 text-sm">{movie.release_date.substring(0, 4)}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;