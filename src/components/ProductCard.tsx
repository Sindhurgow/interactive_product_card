import React from 'react';
import { useProducts } from '../controllers/useProducts';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { addToCart, increment, decrement } from '../redux/cartSlice';
import { toggleFavorite, isFavorite } from '../controllers/useFavorites';
import '../styles/card.css';
import './ProductCard.css';

const ProductCard = () => {
  const { data, isLoading, isError } = useProducts();
  const cart = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();

  if (isLoading) return <div className="loading">Loading products...</div>;
  if (isError) return <div className="error">Failed to load products.</div>;

  return (
    <div className="product-grid">
      {data?.map((product) => (
        <div className="card" key={product.id}>
          <img src={product.image} alt={product.title} />
          <h3>{product.title}</h3>
          <p>${product.price}</p>
          <p>{product.description}</p>
          <div className="actions">
            <button onClick={() => dispatch(addToCart(product.id))}>Add to Cart</button>
            <div className="quantity">
              <button onClick={() => dispatch(decrement(product.id))}>-</button>
              <span>{cart[product.id] || 0}</span>
              <button onClick={() => dispatch(increment(product.id))}>+</button>
            </div>
            <button onClick={() => toggleFavorite(product.id)}>
              {isFavorite(product.id) ? '❤️' : '🤍'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductCard;
