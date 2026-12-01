import { CartContext } from "./cart-context.js";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { useAuth } from "../hooks/useAuth.js";

function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useLocalStorage(
    `campuseats-cart-${user?.uid ?? "guest"}`,
    [],
  );

  const count = cart.reduce((sum, line) => sum + line.qty, 0);
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0);

  function addToCart(item) {
    setCart((prev) => {
      const existing = prev.find((line) => line.item.id === item.id);
      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
        );
      }
      return [...prev, { item, qty: 1, note: "" }];
    });
  }

  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
        )
        .filter((line) => line.qty > 0),
    );
  }

  function changeNote(itemId, note) {
    setCart((prev) =>
      prev.map((line) => (line.item.id === itemId ? { ...line, note } : line)),
    );
  }

  function removeFromCart(itemId) {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId));
  }

  // Saves the order, empties the cart, and returns the order for the caller.
  function clearCart() {
    setCart([]);
  }

  const value = {
    cart,
    count,
    total,
    addToCart,
    changeQty,
    changeNote,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
