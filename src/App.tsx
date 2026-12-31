import { useEffect, useState } from 'react';

type Product = {
  id: number;
  name: string;
  description: string;
  price_cents: number;
  image_url: string;
  created_at: Date;
};

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';

function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch(`${API_URL}/products`)
      .then((response) => response.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <>
      <header>
        <span>Tienda</span>
      </header>
      <main>
        <h1>Todo lo que va en tu negocio</h1>
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              <img src={product.image_url} alt='' />
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p>{product.price_cents}</p>
            </li>
          ))}
        </ul>
      </main>
      <footer>Tienda de prueba. No existen cobros, ni envíos.</footer>
    </>
  );
}

export default App;
