import React from "react";

const ProductList = () => {
  const products = [
    { id: 1, name: "Laptop", category: "Komputery", price: 3500 },
    { id: 2, name: "Mysz", category: "Akcesoria", price: 80 },
    { id: 3, name: "Klawiatura", category: "Akcesoria", price: 200 },
    { id: 4, name: "Monitor", category: "Monitory", price: 900 }
  ];
  const cheapProducts = products.filter((product) => product.price < 1000);

  return (
    <div>
      <h2>Tanie produkty (poniżej 1000 zł):</h2>
      {cheapProducts.map((product) => (
        <div key={product.id}>
          <p>
            <strong>{product.name}</strong> – {product.price} zł
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;