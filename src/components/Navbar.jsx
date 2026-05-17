import { FaHeart, FaShoppingBag, FaSearch, FaHome } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";
import logo from "../assets/logo.svg";

const Navbar = ({ searchQuery, setSearchQuery, cartItems = [], currentPage, setCurrentPage }) => {
  const [showSearchInput, setShowSearchInput] = useState(false);

  // Calculate total items in cart
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleLogoClick = () => {
    setCurrentPage("home");
    setShowSearchInput(false);
  };

  const handleCartClick = () => {
    setCurrentPage("cart");
    setShowSearchInput(false);
  };

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-yellow-700"
    >
      <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
        <div 
          onClick={handleLogoClick}
          className="cursor-pointer hover:opacity-80 duration-300 w-16 h-16"
        >
          <img src={logo} alt="Muskan Jewellery Logo" className="w-full h-full object-contain" />
        </div>

        <ul className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
          <li 
            onClick={handleLogoClick}
            className="hover:text-[#D4AF37] duration-300 cursor-pointer flex items-center gap-2"
          >
            <FaHome size={14} />
            Home
          </li>
          <li className="hover:text-[#D4AF37] duration-300 cursor-pointer">Rings</li>
          <li className="hover:text-[#D4AF37] duration-300 cursor-pointer">Necklaces</li>
          <li className="hover:text-[#D4AF37] duration-300 cursor-pointer">Earrings</li>
        </ul>

        <div className="flex gap-5 text-lg items-center">
          {showSearchInput && (
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-3 py-2 rounded bg-black/50 border border-[#D4AF37] text-white placeholder-gray-400 focus:outline-none"
              autoFocus
            />
          )}
          <FaSearch 
            className="hover:text-[#D4AF37] cursor-pointer duration-300" 
            onClick={() => setShowSearchInput(!showSearchInput)}
          />
          <FaHeart className="hover:text-[#D4AF37] cursor-pointer duration-300" />
          <div className="relative cursor-pointer" onClick={handleCartClick}>
            <FaShoppingBag className="hover:text-[#D4AF37] duration-300" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#D4AF37] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
