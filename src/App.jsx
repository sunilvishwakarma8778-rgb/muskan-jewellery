import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Cart from "./components/Cart";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [currentPage, setCurrentPage] = useState("home"); // "home" or "cart"

  const addToCart = (product) => {
    // Check if product already exists in cart
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      // If it exists, increase quantity
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // If it doesn't exist, add it with quantity 1
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  return (
    <div className="bg-black text-white overflow-hidden pt-20">
      <Navbar 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        cartItems={cartItems}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      
      {currentPage === "home" ? (
        <>
          <Hero />
          <ProductGrid searchQuery={searchQuery} addToCart={addToCart} />
          <Banner />
          <Footer />
        </>
      ) : (
        <>
          <Cart 
            cartItems={cartItems} 
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
          />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
