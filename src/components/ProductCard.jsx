import { motion } from "framer-motion";

const ProductCard = ({ product, addToCart }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group bg-[#111] border border-[#222] rounded-2xl overflow-hidden hover:border-[#D4AF37] duration-500"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt="product"
          className="w-full h-[320px] object-cover group-hover:scale-110 duration-700"
        />
      </div>

      <div className="p-5">
        <h3 className="text-xl mb-2">{product.name}</h3>
        <p className="text-[#D4AF37] text-lg font-semibold">{product.price}</p>

        <button 
          onClick={() => addToCart(product)}
          className="mt-5 w-full py-3 rounded-full border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black duration-500 font-semibold"
        >
          Add To Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
