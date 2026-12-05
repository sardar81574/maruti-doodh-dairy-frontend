
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";

import API from "../../services/api";
import { useCart } from "../../context/CartContext";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  const { addToCart } = useCart();

  const customerToken = localStorage.getItem("customerToken");

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/wishlist", {
        headers: {
          Authorization: `Bearer ${customerToken}`
        }
      });

      setWishlist(response.data.wishlist || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load wishlist"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const removeFromWishlist = async (productId) => {
    try {
      setRemovingId(productId);

      await API.delete(`/wishlist/${productId}`, {
        headers: {
          Authorization: `Bearer ${customerToken}`
        }
      });

      setWishlist((prev) =>
        prev.filter((item) => item.productId?._id !== productId)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Unable to remove product");
    } finally {
      setRemovingId(null);
    }
  };

  const handleAddToCart = (product) => {
    if (!product || product.stock <= 0 || product.isAvailable === false) {
      alert("This product is currently unavailable");
      return;
    }

    addToCart(product);
    alert("Product added to cart!");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading wishlist...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
        <p className="text-red-600">{error}</p>
        <button
          onClick={fetchWishlist}
          className="bg-green-700 text-white px-5 py-2 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f8f2] px-4 py-10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <div className="flex items-center gap-3">
            <Heart className="text-red-500" size={30} />
            <h1 className="text-3xl font-bold text-gray-900">
              My Wishlist
            </h1>
          </div>

          <p className="text-gray-500 mt-2">
            Your favourite dairy products in one place.
          </p>

          <p className="text-sm text-gray-600 mt-2">
            {wishlist.length} saved products
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
            <Heart size={55} className="mx-auto text-gray-300 mb-4" />

            <h2 className="text-xl font-bold text-gray-800">
              Your wishlist is empty
            </h2>

            <p className="text-gray-500 mt-2">
              Save your favourite products here.
            </p>

            <Link
              to="/products"
              className="inline-block mt-6 bg-green-700 text-white px-6 py-3 rounded-xl"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((item) => {
              const product = item.productId;

              if (!product) return null;

              const productId = product._id;
              const unavailable =
                product.stock <= 0 || product.isAvailable === false;

              return (
                <div
                  key={item._id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                >
                  <Link to={`/products/${productId}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-52 object-cover"
                    />
                  </Link>

                  <div className="p-5">
                    <p className="text-xs uppercase tracking-wider text-green-700 font-semibold">
                      {product.category}
                    </p>

                    <Link to={`/products/${productId}`}>
                      <h2 className="text-xl font-bold text-gray-900 mt-1">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="text-green-800 font-bold text-lg mt-3">
                      ₹{product.price}
                      <span className="text-sm text-gray-500 font-normal">
                        {" "}/ {product.unit}
                      </span>
                    </p>

                    <p className={`text-sm mt-2 ${
                      unavailable ? "text-red-600" : "text-green-700"
                    }`}>
                      {unavailable
                        ? "Out of Stock"
                        : `${product.stock} available`}
                    </p>

                    <div className="flex gap-3 mt-5">
                      <button
                        onClick={() => handleAddToCart(product)}
                        disabled={unavailable}
                        className="flex-1 flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:bg-gray-400 text-white py-3 rounded-xl"
                      >
                        <ShoppingCart size={18} />
                        Add to Cart
                      </button>

                      <button
                        onClick={() => removeFromWishlist(productId)}
                        disabled={removingId === productId}
                        title="Remove from wishlist"
                        className="px-4 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
