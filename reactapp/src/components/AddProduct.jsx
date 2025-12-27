import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const AddProduct = () => {
  const { addProduct } = useProducts();
  const history = useHistory();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState('');

  const handleSubmit = () => {
    addProduct({
      name,
      description,
      stock: Number(stock),
    });
    history.push('/');
  };

  return (
    <div>
      <input
        placeholder="Product Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        placeholder="Product Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <input
        placeholder="Stock Quantity"
        value={stock}
        onChange={e => setStock(e.target.value)}
      />

      <button onClick={handleSubmit}>Save product</button>
    </div>
  );
};

export default AddProduct;
