import { useState, useEffect } from "react";

function Spin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=6&delay=3000"
        );

        if (!response.ok) {
          throw new Error("Błąd pobierania danych");
        }

        const data = await response.json();
        setProducts(data.products);
      } catch {
        setError(true);
      }

      setLoading(false);
    }

    loadProducts();
  }, []);

  return (
    <div className="container mt-4">
      <h1>Katalog produktów</h1>

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Ładowanie...</span>
          </div>
          <p className="mt-3">Trwa pobieranie produktów...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          Nie udało się pobrać produktów.
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <p>Brak produktów do wyświetlenia.</p>
      )}

      <div className="row">
        {products.map(product => (
          <div className="col-md-4 mb-3" key={product.id}>
            <div className="card h-100">
              <div className="card-body">
                <h2 className="card-title h5">{product.title}</h2>
                <p>Cena: {product.price} $</p>
                <p>Ocena: {product.rating}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Spin;