import products from "../data/products";
import ProductCard from "./ProductCard";

const ProductGrid = ({ searchQuery = "", addToCart }) => {
  // Filter products based on search query
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.price.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-[#D4AF37] uppercase tracking-[5px] mb-3">
            Exclusive Jewellery
          </p>

          <h2 className="text-4xl font-light">
            {searchQuery ? `Search Results for "${searchQuery}"` : "Elegant Collections"}
          </h2>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No products found for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
