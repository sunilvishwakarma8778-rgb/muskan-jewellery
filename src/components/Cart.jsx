import { motion } from "framer-motion";
import { FaTrash, FaWhatsapp } from "react-icons/fa";

const Cart = ({ cartItems, removeFromCart, updateQuantity }) => {
  // Calculate total price
  const totalPrice = cartItems.reduce((total, item) => {
    const price = parseInt(item.price.replace(/[₹,\s]/g, ""));
    return total + price * item.quantity;
  }, 0);

  // Format price to Indian rupees
  const formatPrice = (amount) => {
    return "₹ " + amount.toLocaleString("en-IN");
  };

  // WhatsApp integration function
  const sendToWhatsApp = () => {
    const phoneNumber = "6392423927"; // WhatsApp number without +91
    
    // Create message with cart details
    let message = "🛍️ *Muskan Jewellery - Order Details*\n\n";
    message += "━━━━━━━━━━━━━━━━━━━━━━━\n";
    
    cartItems.forEach((item, index) => {
      const itemPrice = parseInt(item.price.replace(/[₹,\s]/g, ""));
      const itemTotal = itemPrice * item.quantity;
      message += `${index + 1}. *${item.name}*\n`;
      message += `   Category: ${item.category || "N/A"}\n`;
      message += `   Price: ₹${itemPrice.toLocaleString("en-IN")} x ${item.quantity}\n`;
      message += `   Subtotal: ₹${itemTotal.toLocaleString("en-IN")}\n\n`;
    });
    
    message += "━━━━━━━━━━━━━━━━━━━━━━━\n";
    message += `📦 *Items Count*: ${cartItems.length}\n`;
    message += `💰 *Subtotal*: ${formatPrice(totalPrice)}\n`;
    message += `🚚 *Shipping*: Free\n`;
    message += `📊 *Tax (18%)*: ${formatPrice(Math.round(totalPrice * 0.18))}\n`;
    message += `💳 *Total Amount*: ${formatPrice(Math.round(totalPrice + totalPrice * 0.18))}\n\n`;
    message += "━━━━━━━━━━━━━━━━━━━━━━━\n";
    message += "Thank you for your interest! 🙏";
    
    // Create WhatsApp link
    const whatsappURL = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappURL, "_blank");
  };

  if (cartItems.length === 0) {
    return (
      <section className="min-h-screen py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-light mb-12">Your Cart</h1>
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl mb-6">Your cart is empty</p>
            <a href="/" className="inline-block px-8 py-3 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black duration-500">
              Continue Shopping
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-light mb-12">Your Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#111] border border-[#222] rounded-lg p-6 hover:border-[#D4AF37] duration-300"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 items-center">
                    {/* Product Image */}
                    <div className="sm:col-span-1">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-[150px] object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="sm:col-span-2">
                      <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                      <p className="text-[#D4AF37] text-lg font-semibold mb-4">
                        {item.price}
                      </p>
                      {item.category && (
                        <p className="text-gray-400 text-sm">
                          Category: <span className="text-[#D4AF37]">{item.category}</span>
                        </p>
                      )}
                    </div>

                    {/* Quantity & Actions */}
                    <div className="sm:col-span-1 flex flex-col items-end gap-4">
                      <div className="flex items-center gap-3 border border-[#D4AF37] rounded-lg p-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black duration-300"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black duration-300"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-400 duration-300 flex items-center gap-2"
                      >
                        <FaTrash size={16} />
                        Remove
                      </button>

                      <p className="text-[#D4AF37] font-semibold text-lg">
                        {formatPrice(
                          parseInt(item.price.replace(/[₹,\s]/g, "")) * item.quantity
                        )}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#111] border border-[#D4AF37] rounded-lg p-8 sticky top-32"
            >
              <h2 className="text-2xl font-semibold mb-8">Order Summary</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Subtotal:</span>
                  <span className="font-semibold">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Shipping:</span>
                  <span className="font-semibold text-green-400">Free</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Tax (18%):</span>
                  <span className="font-semibold">
                    {formatPrice(Math.round(totalPrice * 0.18))}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#222] pt-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold">Total:</span>
                  <span className="text-2xl font-bold text-[#D4AF37]">
                    {formatPrice(Math.round(totalPrice + totalPrice * 0.18))}
                  </span>
                </div>
              </div>

              <button 
                onClick={sendToWhatsApp}
                className="w-full py-4 bg-[#25D366] text-black font-bold rounded-full hover:bg-[#20BA5C] duration-300 mb-4 flex items-center justify-center gap-2 transition-all transform hover:scale-105"
              >
                <FaWhatsapp size={20} />
                Proceed to Checkout
              </button>

              <button className="w-full py-3 border border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-black duration-300">
                Continue Shopping
              </button>

              {/* Items Count */}
              <div className="mt-8 pt-8 border-t border-[#222] text-center">
                <p className="text-gray-400">
                  <span className="text-[#D4AF37] font-bold">{cartItems.length}</span> item(s) in cart
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cart;
