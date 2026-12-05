
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  CheckCircle,
  ArrowLeft,
  MapPin,
  Plus,
  Home,
  Briefcase
} from "lucide-react";

import { useCart } from "../context/CartContext";
import API from "../services/api";
import { loadRazorpay } from "../utils/loadRazorpay";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();

  const submitLock = useRef(false);

  const [formData, setFormData] = useState({
    customerName: "",
    mobile: "",
    address: ""
  });

  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [useNewAddress, setUseNewAddress] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("COD");

  const [loading, setLoading] = useState(false);
  const [addressLoading, setAddressLoading] = useState(true);
  const [error, setError] = useState("");
  const [successOrder, setSuccessOrder] = useState(null);

  const customerToken = localStorage.getItem("customerToken");

  // LOAD CUSTOMER PROFILE
  useEffect(() => {
    const fetchCustomerProfile = async () => {
      const token = localStorage.getItem("customerToken");

      if (!token) {
        setAddressLoading(false);
        return;
      }

      try {
        const response = await API.get("/customer/profile", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const customer =
          response.data.customer || response.data.profile;

        if (customer) {
          setFormData((prev) => ({
            ...prev,
            customerName: customer.name || "",
            mobile: customer.mobile || ""
          }));

          const addresses = customer.addresses || [];
          setSavedAddresses(addresses);

          const defaultAddress =
            addresses.find((address) => address.isDefault) ||
            addresses[0];

          if (defaultAddress) {
            setSelectedAddressId(defaultAddress._id);

            setFormData((prev) => ({
              ...prev,
              customerName:
                defaultAddress.fullName || customer.name || "",
              mobile:
                defaultAddress.mobile || customer.mobile || ""
            }));
          } else {
            setUseNewAddress(true);
          }
        }
      } catch (err) {
        console.error("Profile Fetch Error:", err);
      } finally {
        setAddressLoading(false);
      }
    };

    fetchCustomerProfile();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // SELECT SAVED ADDRESS
  const handleSelectAddress = (address) => {
    setSelectedAddressId(address._id);
    setUseNewAddress(false);

    setFormData((prev) => ({
      ...prev,
      customerName: address.fullName || "",
      mobile: address.mobile || ""
    }));

    setError("");
  };

  // FORMAT SAVED ADDRESS
  const formatSavedAddress = (address) => {
    return [
      address.house,
      address.area,
      address.landmark,
      address.city,
      address.state,
      `PIN: ${address.pincode}`
    ]
      .filter(Boolean)
      .join(", ");
  };

  // GET AND VALIDATE DELIVERY DETAILS
const getDeliveryDetails = () => {
  let selectedAddress = null;

  if (!useNewAddress && selectedAddressId) {
    selectedAddress = savedAddresses.find(
      (address) => address._id === selectedAddressId
    );

    if (!selectedAddress) {
      throw new Error(
        "Selected address is unavailable. Please select another address."
      );
    }
  }

  if (
    savedAddresses.length > 0 &&
    !useNewAddress &&
    !selectedAddress
  ) {
    throw new Error("Please select a delivery address.");
  }

  const customerName = selectedAddress
    ? selectedAddress.fullName
    : formData.customerName;

  const mobile = selectedAddress
    ? selectedAddress.mobile
    : formData.mobile;

  const address = selectedAddress
    ? formatSavedAddress(selectedAddress)
    : formData.address.trim();

  if (!customerName?.trim()) {
    throw new Error("Please enter your full name.");
  }

  if (!/^[0-9]{10}$/.test(mobile?.trim() || "")) {
    throw new Error("Please enter a valid 10-digit mobile number.");
  }

  if (!address?.trim()) {
    throw new Error("Please enter your delivery address.");
  }

  return {
    customerName: customerName.trim(),
    mobile: mobile.trim(),
    address: address.trim()
  };
};
  // COD ORDER
  const placeCODOrder = async (deliveryDetails, config) => {
    const orderData = {
      ...deliveryDetails,
      paymentMethod: "COD",
      items: cartItems.map((item) => ({
        productId: item._id || item.id,
        quantity: item.quantity
      }))
    };

    const response = await API.post(
      "/orders",
      orderData,
      config
    );

    if (!response.data.success || !response.data.order) {
      throw new Error(
        response.data.message || "Unable to place your order."
      );
    }

    setSuccessOrder(response.data.order);
    clearCart();
  };

  // RAZORPAY ONLINE PAYMENT
  const startOnlinePayment = async (deliveryDetails, config) => {
    if (!customerToken) {
      throw new Error(
        "Please login before choosing online payment."
      );
    }

    const scriptLoaded = await loadRazorpay();

    if (!scriptLoaded) {
      throw new Error(
        "Unable to load Razorpay Checkout. Please try again."
      );
    }

    // CREATE PAYMENT ORDER ON BACKEND
    const response = await API.post(
      "/payments/create-order",
      {
        ...deliveryDetails,
        items: cartItems.map((item) => ({
          productId: item._id || item.id,
          quantity: item.quantity
        }))
      },
      config
    );

    if (
      !response.data.success ||
      !response.data.razorpayOrderId ||
      !response.data.keyId
    ) {
      throw new Error(
        response.data.message ||
        "Unable to create payment order."
      );
    }

    const paymentOrder = response.data;

    return new Promise((resolve, reject) => {
      let paymentHandled = false;

      const options = {
        key: paymentOrder.keyId,
        amount: paymentOrder.amount,
        currency: paymentOrder.currency,

        name: "Maruti Doodh Dairy",
        description: "Fresh Dairy Products",

        order_id: paymentOrder.razorpayOrderId,

        prefill: {
          name: deliveryDetails.customerName,
          contact: deliveryDetails.mobile
        },

        notes: {
          internalOrderId: paymentOrder.orderId
        },

        theme: {
          color: "#14532d"
        },

        // PAYMENT SUCCESS HANDLER
        handler: async function (paymentResponse) {
          if (paymentHandled) return;

          paymentHandled = true;

          try {
            const verifyResponse = await API.post(
              "/payments/verify-payment",
              {
                razorpay_order_id:
                  paymentResponse.razorpay_order_id,

                razorpay_payment_id:
                  paymentResponse.razorpay_payment_id,

                razorpay_signature:
                  paymentResponse.razorpay_signature
              },
              config
            );

            if (
              !verifyResponse.data.success ||
              !verifyResponse.data.order ||
              verifyResponse.data.order.paymentStatus !== "PAID"
            ) {
              throw new Error(
                verifyResponse.data.message ||
                "Payment confirmation is not complete."
              );
            }

            resolve(verifyResponse.data.order);

          } catch (verificationError) {
            const message =
              verificationError.response?.data?.message ||
              verificationError.message ||
              "Payment confirmation is pending.";

            reject(
              new Error(
                "Payment was submitted, but confirmation is not complete. " +
                message +
                " Please check My Orders before attempting another payment."
              )
            );
          }
        },

        // PAYMENT WINDOW CLOSED
        modal: {
          ondismiss: function () {
            if (!paymentHandled) {
              paymentHandled = true;

              reject(
                new Error(
                  "Payment window closed. Your cart is unchanged. " +
                  "If payment was completed, check My Orders before trying again. " +
                  "Unpaid stock reservations expire automatically."
                )
              );
            }
          }
        }
      };

      try {
        const razorpay = new window.Razorpay(options);

        // PAYMENT FAILED
        razorpay.on("payment.failed", function (paymentError) {
          if (paymentHandled) return;

          paymentHandled = true;

          reject(
            new Error(
              paymentError.error?.description ||
              "Payment failed. Please check My Orders before trying again."
            )
          );
        });

        razorpay.open();

      } catch (err) {
        if (!paymentHandled) {
          paymentHandled = true;

          reject(
            new Error(
              "Unable to open Razorpay Checkout."
            )
          );
        }
      }
    });
  };

  // MAIN CHECKOUT SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitLock.current) return;

    submitLock.current = true;

    setError("");

    try {
      if (cartItems.length === 0) {
        throw new Error("Your cart is empty.");
      }

      if (paymentMethod === "ONLINE" && !customerToken) {
        throw new Error(
          "Please login to use online payment."
        );
      }

      setLoading(true);

      const deliveryDetails = getDeliveryDetails();

      const config = customerToken
        ? {
            headers: {
              Authorization: `Bearer ${customerToken}`
            }
          }
        : {};

      if (paymentMethod === "COD") {
        await placeCODOrder(deliveryDetails, config);
      } else {
        const order = await startOnlinePayment(
          deliveryDetails,
          config
        );

        setSuccessOrder(order);
        clearCart();
      }

    } catch (err) {
      console.error("Checkout Error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to complete checkout."
      );

    } finally {
      setLoading(false);
      submitLock.current = false;
    }
  };

  // SUCCESS SCREEN
  if (successOrder) {
    const isPaid = successOrder.paymentStatus === "PAID";

    return (
      <main className="min-h-screen bg-[#fffdf5] flex items-center justify-center px-6 py-16">
        <div className="bg-white max-w-lg w-full rounded-3xl shadow-lg p-8 text-center">

          <div className="w-20 h-20 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle size={45} />
          </div>

          <h1 className="text-3xl font-extrabold text-green-950 mt-6">
            Order Placed!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you! Your dairy order has been placed successfully.
          </p>

          <div className="bg-green-50 rounded-xl p-5 mt-7 text-left">
            <p className="text-gray-600 text-sm">
              Order ID
            </p>

            <p className="font-bold text-green-950 break-all">
              {successOrder._id}
            </p>

            <div className="flex justify-between mt-4">
              <span>Total Amount</span>

              <span className="font-extrabold text-green-950">
                ₹{successOrder.totalAmount}
              </span>
            </div>

            <div className="flex justify-between mt-3 gap-3">
              <span>Payment</span>

              <span className="font-bold text-right">
                {successOrder.paymentMethod === "COD"
                  ? "Cash on Delivery"
                  : isPaid
                    ? "Online Payment Successful"
                    : "Payment Pending"}
              </span>
            </div>

            <div className="flex justify-between mt-3">
              <span>Payment Status</span>

              <span className="font-bold">
                {successOrder.paymentStatus}
              </span>
            </div>
          </div>

          <Link
            to="/products"
            className="inline-block bg-green-950 text-white px-8 py-4 rounded-full font-bold mt-8 hover:bg-yellow-600 transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/customer/orders"
            className="block text-green-900 font-bold mt-5"
          >
            View My Orders
          </Link>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fffdf5]">

      <section className="bg-green-950 text-white text-center py-14 px-6">
        <p className="text-yellow-400 font-bold tracking-[4px]">
          COMPLETE YOUR ORDER
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
          Checkout
        </h1>

        <p className="text-green-100 mt-4">
          Fresh dairy products delivered to your doorstep.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14">

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
            <ShoppingBag
              size={48}
              className="mx-auto text-green-900"
            />

            <h2 className="text-2xl font-bold text-green-950 mt-5">
              Your cart is empty
            </h2>

            <Link
              to="/products"
              className="inline-block bg-green-950 text-white px-7 py-3 rounded-full mt-6"
            >
              Explore Products
            </Link>
          </div>
        ) : (

          <div className="grid lg:grid-cols-3 gap-10">

            {/* DELIVERY DETAILS */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-7 md:p-10">

              <h2 className="text-2xl font-extrabold text-green-950 mb-8">
                Delivery Details
              </h2>

              {addressLoading ? (
                <p className="text-gray-500 py-5">
                  Loading your saved addresses...
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* SAVED ADDRESSES */}
                  {savedAddresses.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-green-950 flex items-center gap-2">
                          <MapPin size={20} />
                          Select Delivery Address
                        </h3>

                        <Link
                          to="/customer/profile"
                          className="text-sm font-bold text-green-800 hover:text-yellow-600"
                        >
                          Manage Addresses
                        </Link>
                      </div>

                      <div className="space-y-3">
                        {savedAddresses.map((address) => (
                          <button
                            key={address._id}
                            type="button"
                            onClick={() => handleSelectAddress(address)}
                            className={`w-full text-left border-2 rounded-2xl p-4 transition ${
                              selectedAddressId === address._id &&
                              !useNewAddress
                                ? "border-green-800 bg-green-50"
                                : "border-gray-200 hover:border-green-400"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <input
                                type="radio"
                                checked={
                                  selectedAddressId === address._id &&
                                  !useNewAddress
                                }
                                readOnly
                                className="mt-1 accent-green-800"
                              />

                              <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-bold text-green-950">
                                    {address.fullName}
                                  </span>

                                  <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                                    {address.addressType === "HOME" ? (
                                      <Home size={12} className="inline mr-1" />
                                    ) : address.addressType === "WORK" ? (
                                      <Briefcase size={12} className="inline mr-1" />
                                    ) : null}

                                    {address.addressType}
                                  </span>

                                  {address.isDefault && (
                                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full font-bold">
                                      DEFAULT
                                    </span>
                                  )}
                                </div>

                                <p className="text-sm text-gray-600 mt-2">
                                  {formatSavedAddress(address)}
                                </p>

                                <p className="text-sm text-gray-500 mt-1">
                                  Mobile: {address.mobile}
                                </p>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setUseNewAddress(true);
                          setSelectedAddressId("");

                          setFormData({
                            customerName: "",
                            mobile: "",
                            address: ""
                          });
                        }}
                        className={`w-full mt-4 border-2 border-dashed rounded-2xl p-4 flex items-center justify-center gap-2 font-bold transition ${
                          useNewAddress
                            ? "border-green-800 bg-green-50 text-green-900"
                            : "border-gray-300 text-gray-600 hover:border-green-600"
                        }`}
                      >
                        <Plus size={20} />
                        Deliver to a Different Address
                      </button>
                    </div>
                  )}

                  {/* MANUAL ADDRESS */}
                  {(savedAddresses.length === 0 || useNewAddress) && (
                    <div className="space-y-6">
                      <h3 className="font-bold text-green-950">
                        {savedAddresses.length > 0
                          ? "New Delivery Details"
                          : "Enter Delivery Details"}
                      </h3>

                      <div>
                        <label className="block font-semibold text-gray-700 mb-2">
                          Customer Name
                        </label>

                        <input
                          type="text"
                          name="customerName"
                          value={formData.customerName}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                          maxLength={80}
                          className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-green-800"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-gray-700 mb-2">
                          Mobile Number
                        </label>

                        <input
                          type="tel"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          placeholder="Enter 10-digit mobile number"
                          pattern="[0-9]{10}"
                          maxLength={10}
                          required
                          className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-green-800"
                        />
                      </div>

                      <div>
                        <label className="block font-semibold text-gray-700 mb-2">
                          Full Delivery Address
                        </label>

                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="House number, street, area, city and PIN code"
                          rows={4}
                          maxLength={500}
                          required
                          className="w-full border border-gray-200 rounded-xl px-4 py-4 outline-none focus:border-green-800 resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {/* PAYMENT METHOD */}
                  <div className="bg-green-50 rounded-2xl p-5">
                    <p className="font-bold text-green-950 mb-4">
                      Select Payment Method
                    </p>

                    <label className="flex items-center gap-3 border border-green-200 rounded-xl p-4 bg-white cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="COD"
                        checked={paymentMethod === "COD"}
                        onChange={() => setPaymentMethod("COD")}
                        className="accent-green-800"
                      />

                      <div>
                        <p className="font-bold text-green-950">
                          Cash on Delivery
                        </p>

                        <p className="text-sm text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>
                    </label>

                    <label
                      className={`flex items-center gap-3 border rounded-xl p-4 bg-white mt-3 ${
                        customerToken
                          ? "border-green-200 cursor-pointer"
                          : "border-gray-200 opacity-60"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="ONLINE"
                        checked={paymentMethod === "ONLINE"}
                        disabled={!customerToken}
                        onChange={() => setPaymentMethod("ONLINE")}
                        className="accent-green-800"
                      />

                      <div>
                        <p className="font-bold text-green-950">
                          Online Payment
                        </p>

                        <p className="text-sm text-gray-500">
                          Pay securely using Razorpay.
                        </p>

                        {!customerToken && (
                          <Link
                            to="/login"
                            className="text-sm text-green-800 underline font-bold"
                          >
                            Login to enable online payment
                          </Link>
                        )}
                      </div>
                    </label>
                  </div>

                  {/* ERROR MESSAGE */}
                  {error && (
                    <p className="bg-red-50 text-red-600 rounded-xl p-4 text-sm">
                      {error}
                    </p>
                  )}

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    disabled={loading || cartItems.length === 0}
                    className="w-full bg-green-950 text-white py-4 rounded-xl font-bold hover:bg-yellow-600 transition disabled:opacity-50"
                  >
                    {loading
                      ? "Please wait..."
                      : paymentMethod === "ONLINE"
                        ? "Pay Securely"
                        : "Place COD Order"}
                  </button>

                </form>
              )}

            </div>

            {/* ORDER SUMMARY */}
            <div className="bg-white rounded-3xl shadow-sm p-7 h-fit">
              <h2 className="text-2xl font-extrabold text-green-950">
                Order Summary
              </h2>

              <div className="space-y-5 mt-7">
                {cartItems.map((item) => (
                  <div
                    key={item._id || item.id}
                    className="flex justify-between gap-4"
                  >
                    <div>
                      <p className="font-bold text-green-950">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        ₹{item.price} × {item.quantity}
                      </p>
                    </div>

                    <p className="font-bold text-green-950">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t mt-7 pt-6 flex justify-between text-xl font-extrabold">
                <span>Total</span>

                <span className="text-green-900">
                  ₹{cartTotal}
                </span>
              </div>

              <Link
                to="/cart"
                className="flex items-center justify-center gap-2 text-green-900 font-bold mt-7"
              >
                <ArrowLeft size={18} />
                Back to Cart
              </Link>
            </div>

          </div>
        )}

      </section>
    </main>
  );
}

export default Checkout;
