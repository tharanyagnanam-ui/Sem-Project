import React from 'react';
import { Switch, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';
import ProductDetails from './components/ProductDetails';
import Stock from './components/Stock';

function App() {
  return (
    <>
      <Navbar />
      <Switch>
        <Route exact path="/" component={ProductList} />
        <Route path="/add" component={AddProduct} />
        <Route path="/product/:id" component={ProductDetails} />
        <Route path="/stock/:id" component={Stock} />
      </Switch>
    </>
  );
}

export default App;
