import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const localData = localStorage.getItem('cartItems');
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, qty, selectedVariations = {}) => {
    // Create a unique key for the item based on product ID and selected variations
    const variationString = Object.entries(selectedVariations)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, value]) => `${key}:${value}`)
      .join('|');
    
    const cartItemId = variationString ? `${product._id}_${variationString}` : product._id;

    const existItem = cartItems.find((x) => x.cartItemId === cartItemId);
    
    if (existItem) {
      setCartItems(cartItems.map((x) => 
        x.cartItemId === existItem.cartItemId ? { ...x, qty } : x
      ));
    } else {
      setCartItems([...cartItems, { 
        cartItemId,
        product: product._id, 
        name: product.name, 
        image: product.image, 
        price: product.price, 
        qty,
        variations: selectedVariations
      }]);
    }
  };

  const removeFromCart = (cartItemId) => {
    setCartItems(cartItems.filter((x) => x.cartItemId !== cartItemId));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
