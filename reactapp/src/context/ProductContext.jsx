import React, { createContext, useContext, useState } from 'react';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts(prev => [
      ...prev,
      { ...product, id: Date.now() }
    ]);
  };

  const updateStock = (id, amount) => {
    setProducts(prev =>
      prev.map(p =>
        p.id === id ? { ...p, stock: p.stock + amount } : p
      )
    );
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateStock }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
