

import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowRight,
  ShoppingCart,
  Plus,
  Minus,
  Trash2
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    updateQuantity,
    removeFromCart,
    cartTotal
  } = useCart();
const navigate = useNavigate();
  const totalAmount = cartTotal;

  return (
    <main className="min-h-screen bg-[#fffdf5]">

      {/* Heading */}
      <section className="bg-green-950 text-white text-center py-16 px-6">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          YOUR SHOPPING
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
          Shopping Cart
        </h1>

        <p className="text-green-100 mt-4">
          Your favourite dairy products, all in one place.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-sm text-center py-16 px-6">

            <div className="w-24 h-24 bg-green-100 text-green-950 rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag size={42} />
            </div>

            <h2 className="text-3xl font-extrabold text-green-950 mt-7">
              Your Cart is Empty!
            </h2>

            <p className="text-gray-500 mt-4">
              You haven't added any dairy products to your cart yet.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-3 bg-green-950 text-white px-8 py-4 rounded-full font-bold mt-8 hover:bg-yellow-600 transition"
            >
              <ShoppingCart size={20} />
              Explore Products
              <ArrowRight size={18} />
            </Link>

          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-5">

              {cartItems.map((item) => (
                <div
                  key={item._id || item.id}
                  className="bg-white rounded-2xl shadow-sm p-5 flex flex-col sm:flex-row gap-5 items-center"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-xl"
                  />

                  <div className="flex-1 text-center sm:text-left">

                    <h3 className="font-bold text-green-950 text-lg">
                      {item.name}
                    </h3>

                    <p className="text-yellow-700 font-bold mt-2">
                      ₹{item.price} / {item.unit}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-center sm:justify-start gap-3 mt-4">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item._id || item.id,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                        className="w-9 h-9 rounded-full bg-green-100 text-green-950 flex items-center justify-center hover:bg-green-200 disabled:opacity-40"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-bold text-green-950 min-w-6 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item._id || item.id,
                            item.quantity + 1
                          )
                        }
                        className="w-9 h-9 rounded-full bg-green-100 text-green-950 flex items-center justify-center hover:bg-green-200"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>

                    </div>

                  </div>

                  <div className="flex flex-row sm:flex-col items-center gap-4">

                    <p className="font-extrabold text-green-950 text-lg">
                      ₹{Number(item.price) * item.quantity}
                    </p>

                    <button
                      onClick={() =>
                        removeFromCart(item._id || item.id)
                      }
                      className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-semibold"
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-3xl shadow-sm p-7 h-fit">

              <h2 className="text-2xl font-extrabold text-green-950">
                Order Summary
              </h2>

              <div className="flex justify-between mt-8 text-gray-600">
                <span>Total Items</span>
                <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>

              <div className="flex justify-between mt-4 text-gray-600">
                <span>Subtotal</span>
                <span>₹{totalAmount}</span>
              </div>

              <div className="flex justify-between mt-4 text-gray-600">
                <span>Delivery</span>
                <span>To be calculated</span>
              </div>

              <div className="border-t mt-6 pt-6 flex justify-between font-extrabold text-xl">
                <span>Total</span>
                <span className="text-green-900">₹{totalAmount}</span>
              </div>

              <button
  onClick={() => navigate("/checkout")}
  className="w-full bg-green-950 text-white py-4 rounded-xl font-bold mt-8 hover:bg-yellow-600 transition"
>
  Proceed to Checkout
</button>
              <Link
                to="/products"
                className="block text-center text-green-900 font-bold mt-5 hover:text-yellow-700"
              >
                Continue Shopping
              </Link>

            </div>

          </div>
        )}

      </section>
    </main>
  );
}

export default Cart;
