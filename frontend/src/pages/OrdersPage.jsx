import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../data/api";

const steps = ["UNCONFIRMED", "ASSIGNED", "TRANSPORT", "SHIPPING", "DELIVERED"];
const pretty = (value) => (value || "").toLowerCase().replaceAll("_", " ").replace(/^\w/, (letter) => letter.toUpperCase());
const money = (value) => Number(value || 0).toFixed(2);

export default function OrdersPage() {
  const { orderId } = useParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    apiRequest("/orders/my").then((result) => {
      if (!cancelled) { setOrders(result || []); setError(""); }
    }).catch((requestError) => {
      if (!cancelled) setError(requestError.message || "Could not load your orders.");
    }).finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);
  const decorated = useMemo(() => orders.map((order) => {
    const items = order.items || order.orderItems || [];
    const total = items.reduce((sum, item) => sum + Number(item.unitPrice ?? item.product?.price ?? 0) * Number(item.quantity || 0), 0);
    return { ...order, items, total };
  }), [orders]);
  const current = decorated.find((item) => String(item.id) === orderId);
  return <div className="store-shell">
    <header className="store-header"><Link className="store-brand" to="/"><span className="brand-mark">N</span><span>Nestora</span></Link><Link className="cart-button" to="/cart">Cart</Link><Link className="cart-button" to="/orders">My orders</Link></header>
    <main className="orders-main"><Link className="back-link" to="/">← Continue shopping</Link>
      {current ? <>
        <p className="eyebrow">ORDER DETAILS</p><h1>Order #{current.id}</h1><Link className="back-link" to="/orders">← All orders</Link>
        <section className="order-detail-card"><div className="order-status-overview"><span>Payment <strong>{pretty(current.paymentStatus)}</strong></span><span>Delivery <strong>{pretty(current.deliveryStatus)}</strong></span><strong>Total ${money(current.total)}</strong></div>
          <div className="order-progress">{steps.map((step, index) => <div className="order-step" key={step}><span className={index <= steps.indexOf(current.deliveryStatus) ? "progress-dot complete" : "progress-dot"}/><small>{pretty(step)}</small></div>)}</div><h2>Items</h2>
          {current.items.length ? current.items.map((item) => <article className="history-item" key={item.id ?? item.product?.id}><img src={item.product?.imageUrl || "/product-default.svg"} alt=""/><span>{item.product?.name || `Product #${item.product?.id ?? ""}`} × {item.quantity}</span><strong>${money(Number(item.unitPrice ?? item.product?.price) * Number(item.quantity))}</strong></article>) : <p>Item details are unavailable for this order.</p>}
        </section>
      </> : <><p className="eyebrow">YOUR ACCOUNT</p><h1>Past orders</h1><p className="page-subtitle">View order contents, payment, and delivery progress.</p>
        {loading ? <p className="order-message">Loading your orders…</p> : error ? <p className="form-error" role="alert">{error}</p> : decorated.length ? <section className="order-history-list">{decorated.map((order) => <Link className="history-card" key={order.id} to={`/orders/${order.id}`}><div><strong>Order #{order.id}</strong><span>{order.items.length} {order.items.length === 1 ? "item" : "items"}</span></div><div><span>Payment: {pretty(order.paymentStatus)}</span><span>Delivery: {pretty(order.deliveryStatus)}</span></div><strong>${money(order.total)} <span aria-hidden="true">→</span></strong></Link>)}</section> : <section className="cart-empty"><p>You haven’t placed an order yet.</p><Link className="primary-btn" to="/">Browse products</Link></section>}
      </>}
    </main>
  </div>;
}
