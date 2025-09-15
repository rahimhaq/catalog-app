import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

type Product = { id: number; title: string; price: number; thumbnail: string; };

const ProductCatalog: FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center">Loading products...</p>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Product Catalog</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="overflow-hidden">
            <CardContent className="p-0">
              <img src={product.thumbnail} alt={product.title} className="w-full h-48 object-cover" />
            </CardContent>
            <CardHeader>
              <CardTitle className="truncate">{product.title}</CardTitle>
              <p className="text-lg font-semibold text-primary">${product.price}</p>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;