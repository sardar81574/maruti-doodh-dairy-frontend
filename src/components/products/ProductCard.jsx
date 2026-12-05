
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Check,
  Eye,
  Heart,
  Star
} from "lucide-react";

import { useCart } from "../../context/CartContext";
import API from "../../services/api";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const [added, setAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const productId = product._id || product.id;
  const customerToken = localStorage.getItem("customerToken");

  const unavailable =
    product.isAvailable === false || Number(product.stock) <= 0;

  // Check whether product is already in wishlist
  useEffect(() => {
    const fetchWishlistStatus = async () => {
      if (!customerToken) return;

      try {
        const response = await API.get("/wishlist", {
          headers: {
            Authorization: `Bearer ${customerToken}`
          }
        });

        const items = response.data.wishlist || [];

        setIsWishlisted(
          items.some(
            (item) => item.productId?._id === productId
          )
        );
      } catch (error) {
        console.error("Wishlist status error:", error);
      }
    };

    fetchWishlistStatus();
  }, [productId, customerToken]);

  // Add or remove wishlist item
  const handleWishlist = async () => {
    if (!customerToken) {
      alert("Please login to use your wishlist.");
      return;
    }

    if (wishlistLoading) return;

    try {
      setWishlistLoading(true);

      if (isWishlisted) {
        await API.delete(`/wishlist/${productId}`, {
          headers: {
            Authorization: `Bearer ${customerToken}`
          }
        });

        setIsWishlisted(false);
        window.dispatchEvent(new Event("wishlist-changed"));
      } else {
        await API.post(
          `/wishlist/${productId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${customerToken}`
            }
          }
        );

        setIsWishlisted(true);
        window.dispatchEvent(new Event("wishlist-changed"));
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Unable to update wishlist. Please try again."
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  // Add to cart
  const handleAddToCart = () => {
    if (unavailable) return;

    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  return (
    <div className="group relative bg-white rounded-[28px] overflow-hidden border border-[#e9e8dc] shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">

      {/* Product Image */}
      <div className="relative overflow-hidden bg-[#f5f1e5]">

        <Link
          to={`/products/${productId}`}
          className="block"
        >
          <img
            src={
              product.image ||
              "https://placehold.co/600x450?text=Maruti+Dairy"
            }
            alt={product.name}
            className="w-full h-60 sm:h-64 object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </Link>

        {/* Category */}
        <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-green-950 text-[10px] font-extrabold uppercase tracking-widest px-4 py-2 rounded-full shadow-sm">
          {product.category}
        </span>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleWishlist}
          disabled={wishlistLoading}
          aria-label={
            isWishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center shadow-md backdrop-blur-sm transition-all duration-300 disabled:opacity-60 ${
            isWishlisted
              ? "bg-red-500 text-white scale-105"
              : "bg-white/95 text-gray-600 hover:bg-red-500 hover:text-white"
          }`}
        >
          <Heart
            size={20}
            fill={isWishlisted ? "currentColor" : "none"}
          />
        </button>

        {/* Unavailable Overlay */}
        {unavailable && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center pointer-events-none">
            <span className="bg-white text-red-600 px-5 py-2 rounded-full text-xs font-bold tracking-wide">
              OUT OF STOCK
            </span>
          </div>
        )}

        {/* Quick Details */}
        <Link
          to={`/products/${productId}`}
          className="absolute bottom-4 right-4 bg-white text-green-950 w-10 h-10 rounded-full flex items-center justify-center shadow-lg opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
          aria-label="View product details"
        >
          <Eye size={18} />
        </Link>
      </div>

      {/* Product Information */}
      <div className="p-5 sm:p-6">

        <div className="flex items-center gap-1 text-yellow-600 mb-2">
          <Star size={13} fill="currentColor" />
          <span className="text-[10px] font-bold uppercase tracking-wider">
            Fresh Dairy Quality
          </span>
        </div>

        <Link to={`/products/${productId}`}>
          <h3 className="text-xl font-extrabold text-green-950 hover:text-yellow-700 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="text-gray-500 text-sm mt-2 leading-6 min-h-[48px] line-clamp-2">
          {product.description ||
            "Fresh and quality dairy product, delivered with care."}
        </p>

        {/* Price and Stock */}
        <div className="flex items-end justify-between mt-5 pt-4 border-t border-gray-100">

          <div>
            <p className="text-xs text-gray-400 font-medium mb-1">
              OUR PRICE
            </p>

            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-green-950">
                ₹{product.price}
              </span>

              <span className="text-xs text-gray-400">
                / {product.unit}
              </span>
            </div>
          </div>

          <span
            className={`text-[10px] font-bold px-3 py-2 rounded-full ${
              unavailable
                ? "bg-red-50 text-red-600"
                : "bg-green-50 text-green-700"
            }`}
          >
            {unavailable
              ? "Unavailable"
              : "In Stock"}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-5">

          <Link
            to={`/products/${productId}`}
            className="flex items-center justify-center gap-2 flex-1 border border-green-950 text-green-950 py-3 rounded-xl text-xs font-bold hover:bg-green-50 transition-all"
          >
            <Eye size={16} />
            Details
          </Link>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={unavailable}
            className="flex items-center justify-center gap-2 flex-1 bg-green-950 text-white py-3 rounded-xl text-xs font-bold hover:bg-yellow-600 hover:text-green-950 transition-all disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
          >
            {added ? (
              <Check size={16} />
            ) : (
              <ShoppingCart size={16} />
            )}

            {added ? "Added" : "Add to Cart"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;
