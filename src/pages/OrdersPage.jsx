import { Link } from "react-router";
import { useMyOrders } from "../hooks/useMyOrders";
import OrderActions from "../components/OrderActions.jsx";

function OrdersPage() {
  const { orders, loading, error } = useMyOrders(); // replaces useCart().orders

  if (loading) return <p className="muted">Loading your orders…</p>;
  if (error)
    return <p className="field-error">Could not load orders: {error}</p>;

  if (orders.length === 0) {
    return (
      <p className="muted">
        No orders yet. <Link to="/">Browse menus</Link>
      </p>
    );
  }

  return (
    <section>
      <h2>Your orders</h2>
      {orders.map((order) => (
        <article key={order.id} className="card">
          <h3>
            {order.vendorName} · pickup {order.pickupTime}
          </h3>
          <ul>
            {order.items.map((i) => (
              <li key={i.itemId}>
                {i.qty} × {i.name}
                {i.note && <span className="muted"> ({i.note})</span>}
              </li>
            ))}
          </ul>
          <p className="muted">
            Placed{" "}
            {order.createdAt
              ? order.createdAt.toDate().toLocaleString("en-MY")
              : "just now"}
          </p>
          <p className="cart-total">RM {order.total.toFixed(2)}</p>
          {order.status === "Received" && <OrderActions order={order} />}
        </article>
      ))}
    </section>
  );
}
export default OrdersPage;
