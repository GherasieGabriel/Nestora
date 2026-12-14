import { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, jsonBody } from "../data/api";

export default function CheckoutPage({ cartItems, onOrderPlaced }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);

  async function placeOrder(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const result = await apiRequest("/orders/checkout", {
        method: "POST",
        body: jsonBody({
          items: cartItems.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
        }),
      });
      setReceipt(result);
      onOrderPlaced();
    } catch (requestError) {
      setError(requestError.message || "Could not place the order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div className="store-shell">
        <header className="store-header">
          <Link className="store-brand" to="/">
            <span className="brand-mark">N</span>
            <span>Nestora</span>
          </Link>
        </header>
        <main className="checkout-page-main">
          <section className="checkout-confirmation">
            <p className="eyebrow">ORDER PLACED</p>
            <h1>Thank you for your order</h1>
            <p>Order number: {receipt.orderId}</p>
            <p>
              Payment: {receipt.paymentStatus} · Delivery: {receipt.deliveryStatus}
            </p>
            <ul>
              {receipt.items.map((item) => (
                <li key={item.productId}>
                  {item.productName} × {item.quantity} — $
                  {Number(item.lineTotal).toFixed(2)}
                </li>
              ))}
            </ul>
            <strong>Total: ${Number(receipt.total).toFixed(2)}</strong>
            <Link className="primary-btn" to="/">
              Continue shopping
            </Link>
            <Link className="secondary-btn" to={`/orders/${receipt.orderId}`}>
              View order details
            </Link>
          </section>
        </main>
      </div>
    );
  }

  const estimatedTotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  return (
    <div className="store-shell">
      <header className="store-header">
        <Link className="store-brand" to="/">
          <span className="brand-mark">N</span>
          <span>Nestora</span>
        </Link>
      </header>
      <main className="checkout-page-main">
        <Link className="back-link" to="/cart">
          &larr; Back to cart
        </Link>
        <h1>Checkout</h1>

        {cartItems.length === 0 ? (
          <section className="cart-empty">
            <p>Your cart is empty.</p>
            <Link className="primary-btn" to="/">
              Browse products
            </Link>
          </section>
        ) : (
          <div className="checkout-summary">
            <h2>Review your order</h2>
            <ul>
              {cartItems.map((item) => (
                <li key={item.id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </strong>
                </li>
              ))}
            </ul>
            <p className="checkout-total">
              <span>Estimated total</span>
              <strong>${estimatedTotal.toFixed(2)}</strong>
            </p>
            <p className="cart-estimate-note">
              The server checks current prices and stock before placing the order.
            </p>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <form onSubmit={placeOrder}>
              <button
                className="primary-btn"
                type="submit"
                disabled={submitting || cartItems.length === 0}
              >
                {submitting ? "Placing order…" : "Place order"}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
