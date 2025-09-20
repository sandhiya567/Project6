import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null); //if we have an errors
  const [loading, setLoading] = useState(true); //to show the loading spinner

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productResponse = await fetch(
          "https://fakestoreapi.com/products"
        );
        const productData = await productResponse.json(); // parse to json format
        setProducts(productData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, []);

  //condition for loading
  if (loading) {
    return <h1>loading data....</h1>;
  }

  //condition for error
  if (error) {
    return <h1>Error : {error}</h1>;
  }

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discount = subtotal * 0.1;
  const total = subtotal - discount;

  return (
    <Router>
      <div className="app-container">
        <Header
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        />
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <ProductList
                  products={products}
                  addToCart={addToCart}
                  cart={cart}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  removeFromCart={removeFromCart}
                  updateQuantity={updateQuantity}
                  subtotal={subtotal}
                  discount={discount}
                  total={total}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
