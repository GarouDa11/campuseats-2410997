import { useLocation, useNavigate } from "react-router";
import MenuItemCard from "./MenuItemCard.jsx";
import useCart from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function MenuList({ items }) {
  const { addToCart } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  function handleAdd(item) {
    if (loading) return;
    if (!user) {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }
    addToCart(item);
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard key={item.id} item={item} onAdd={handleAdd} />
      ))}
    </div>
  );
}
export default MenuList;
