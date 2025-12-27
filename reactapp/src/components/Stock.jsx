import React from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const Stock = () => {
  const { id } = useParams();
  const history = useHistory();
  const { products, updateStock } = useProducts();

  const product = products.find(p => p.id === Number(id));
  if (!product) return null;

  return (
    <div>
      <h1>Stock Management</h1>
      <p>Current Stock: {product.stock}</p>

      <button onClick={() => updateStock(product.id, 1)}>+</button>
      <button onClick={() => updateStock(product.id, -1)}>-</button>

      <button onClick={() => history.push(`/product/${product.id}`)}>
        Back to Product
      </button>
    </div>
  );
};

export default Stock;
