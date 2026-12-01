import { useNavigate } from "react-router";
import CartItem from "../components/CartItem.jsx";
import CheckoutForm from "../components/CheckoutForm.jsx";
import useCart from "../hooks/useCart.js";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { placeOrders } from "../services/orders.js";

function CartPage() {
  const { cart, total, changeQty, changeNote, removeFromCart, clearCart } =
    useCart();
  const { user } = useAuth();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <p className="muted">
        Your cart is empty. Pick something from a menu first.
      </p>
    );
  }

  async function handlePlaceOrder(details) {
    setError("");
    try {
      await placeOrders(user, cart, details);
      clearCart();
      navigate("/orders");
    } catch (err) {
      setError(`Could not place the order: ${err.message}`);
    }
  }
  return (
    <div className="cart-layout">
      <div className="card">
        <ul className="cart-list">
          {cart.map((line) => (
            <CartItem
              key={line.item.id}
              line={line}
              onChangeQty={changeQty}
              onChangeNote={changeNote}
              onRemove={removeFromCart}
            />
          ))}
        </ul>

        <p className="cart-total">Total: RM {total.toFixed(2)}</p>
      </div>
      {error && <p className="error">{error}</p>}
      <CheckoutForm onPlaceOrder={handlePlaceOrder} />
    </div>
  );
}
export default CartPage;
