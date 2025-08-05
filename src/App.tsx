import React from 'react';
import ProductCard from './components/ProductCard';
import ThemeToggle from './components/ThemeToggle';
import './styles/app.css';

const App = () => {
  return (
    <div className="app">
      <ThemeToggle />
      <h1>Product Showcase</h1>
      <ProductCard />
    </div>
  );
};

export default App;
