
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import { useNavigate } from "react-router-dom";

const CartContext = createContext();

export function CartProvider({ children }) {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    () => Boolean(localStorage.getItem("customerToken"))
  );

  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("dairyCart")) || [];
    } catch {
      return [];
    }
  });

  // Listen for login/logout changes
  useEffect(() => {
    const checkLogin = () => {
      const loggedIn = Boolean(
        localStorage.getItem("customerToken")
      );

      setIsLoggedIn(loggedIn);

      if (!loggedIn) {
        setCartItems([]);
        localStorage.removeItem("dairyCart");
      }
    };

    window.addEventListener("customer-auth-changed", checkLogin);

    return () => {
      window.removeEventListener("customer-auth-changed", checkLogin);
    };
  }, []);

  // Save cart only for logged-in customers
  useEffect(() => {
    if (isLoggedIn) {
      localStorage.setItem("dairyCart", JSON.stringify(cartItems));
    } else {
      localStorage.removeItem("dairyCart");
    }
  }, [cartItems, isLoggedIn]);

  // Login protection
  const requireLogin = () => {
    const loggedIn = Boolean(
      localStorage.getItem("customerToken")
    );

    if (!loggedIn) {
      setCartItems([]);
      localStorage.removeItem("dairyCart");
      navigate("/login");

      return false;
    }

    return true;
  };

  // ADD TO CART
  const addToCart = (product) => {
    if (!requireLogin()) return;

    setCartItems((prev) => {
      const productId = product._id || product.id;

      const existing = prev.find(
        (item) => (item._id || item.id) === productId
      );

      if (existing) {
        return prev.map((item) =>
          (item._id || item.id) === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // UPDATE QUANTITY
  const updateQuantity = (productId, quantity) => {
    if (!requireLogin()) return;
    if (quantity < 1) return;

    setCartItems((prev) =>
      prev.map((item) =>
        (item._id || item.id) === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  // REMOVE FROM CART
  const removeFromCart = (productId) => {
    if (!requireLogin()) return;

    setCartItems((prev) =>
      prev.filter(
        (item) => (item._id || item.id) !== productId
      )
    );
  };

  // CLEAR CART
  const clearCart = () => {
    if (!requireLogin()) return;
    setCartItems([]);
  };

  const cartCount = isLoggedIn
    ? cartItems.reduce(
        (total, item) => total + item.quantity,
        0
      )
    : 0;

  const cartTotal = isLoggedIn
    ? cartItems.reduce(
        (total, item) =>
          total + Number(item.price || 0) * item.quantity,
        0
      )
    : 0;

  return (
    <CartContext.Provider
      value={{
        cartItems: isLoggedIn ? cartItems : [],
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,
        isLoggedIn
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
