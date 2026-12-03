
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product.isAvailable) return;

    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">

      <div className="relative overflow-hidden bg-[#f5f1e5]">
        <img
          src={
            product.image ||
            "https://placehold.co/600x450?text=Maruti+Dairy"
          }
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
        />

        <span className="absolute top-4 left-4 bg-green-950 text-white text-xs font-bold px-4 py-2 rounded-full">
          {product.category}
        </span>

        {!product.isAvailable && (
          <span className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold">
            Currently Unavailable
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-green-950">
          {product.name}
        </h3>

        <p className="text-gray-500 text-sm mt-3 leading-6 min-h-12">
          {product.description || "Fresh and quality dairy product."}
        </p>

        <div className="flex items-center justify-between mt-6">
          <div>
            <p className="text-yellow-700 text-2xl font-extrabold">
              ₹{product.price}
            </p>

            <p className="text-gray-400 text-xs mt-1">
              Per {product.unit}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.isAvailable}
            className="flex items-center gap-2 bg-green-950 text-white px-5 py-3 rounded-full text-sm font-bold hover:bg-yellow-600 transition disabled:opacity-50"
          >
            {added ? <Check size={17} /> : <ShoppingCart size={17} />}
            {added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
