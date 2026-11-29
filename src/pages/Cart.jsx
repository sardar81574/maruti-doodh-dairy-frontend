
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight, ShoppingCart } from "lucide-react";

function Cart() {
  // Cart functionality will be connected in the next step.
  const cartItems = [];

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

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
                  key={item._id}
                  className="bg-white rounded-2xl p-5 flex gap-5 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-green-950 text-lg">
                      {item.name}
                    </h3>
                    <p className="text-yellow-700 font-bold mt-2">
                      ₹{item.price} / {item.unit}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-bold text-green-950">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-3xl shadow-sm p-7 h-fit">
              <h2 className="text-2xl font-extrabold text-green-950">
                Order Summary
              </h2>

              <div className="flex justify-between mt-8 text-gray-600">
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
                disabled
                className="w-full bg-gray-300 text-gray-600 py-4 rounded-xl font-bold mt-8 cursor-not-allowed"
              >
                Checkout Coming Soon
              </button>
            </div>

          </div>
        )}

      </section>
    </main>
  );
}

export default Cart;
