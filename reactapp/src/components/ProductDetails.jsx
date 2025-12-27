import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useProducts();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Stock: {product.stock}</p>

      <Link to={`/stock/${product.id}`}>Manage Stock</Link>
    </div>
  );
};

export default ProductDetails;
