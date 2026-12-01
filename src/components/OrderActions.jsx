import { useState } from "react";
import {
  changePickupTime,
  cancelOrder,
  updateOrderStatus,
} from "../services/orders.js";
import OrderStatus from "./OrderStatus.jsx";

function OrderActions({ order }) {
  const [time, setTime] = useState(order.pickupTime);
  const [error, setError] = useState("");
  const editable = order.status === "Preparing";

  async function handleStatus(next) {
    if (!window.confirm(`Mark this order as ${next}? You can't go back.`))
      return;
    setError("");
    try {
      await updateOrderStatus(order.id, next);
    } catch (err) {
      setError(`Could not update the status: ${err.message}`);
    }
  }

  async function handleSaveTime() {
    setError("");
    if (time < "07:00" || time > "22:00") {
      setError("Pickup must be between 7:00 am and 10:00 pm.");
      return;
    }
    try {
      await changePickupTime(order.id, time);
    } catch (err) {
      setError(`Could not change the time: ${err.message}`);
    }
  }

  async function handleCancel() {
    if (!window.confirm(`Cancel your order from ${order.vendorName}?`)) return;
    try {
      await cancelOrder(order.id);
    } catch (err) {
      setError(`Could not cancel the order: ${err.message}`);
    }
  }

  return (
    <div className="order-controls">
      <div className="order-row">
        <OrderStatus status={order.status} onChange={handleStatus} />
        {editable && (
          <div className="pickup-edit">
            <label htmlFor={`time-${order.id}`}>Pickup</label>
            <input
              id={`time-${order.id}`}
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-small"
              onClick={handleSaveTime}
              disabled={time === order.pickupTime}
            >
              Save time
            </button>
          </div>
        )}
      </div>

      {editable && (
        <button
          type="button"
          className="btn btn-small btn-danger"
          onClick={handleCancel}
        >
          Cancel order
        </button>
      )}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
export default OrderActions;
