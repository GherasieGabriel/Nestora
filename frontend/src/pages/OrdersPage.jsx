import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../data/api";
import { mockOrders } from "../data/mockData";

const deliverySteps = [
  "UNCONFIRMED",
  "ASSIGNED",
  "TRANSPORT",
  "SHIPPING",
  "DELIVERED",
];
const pretty = (value) =>
  (value || "")
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/^\w/, (letter) => letter.toUpperCase());

export default function OrdersPage() {
  const [orders, setOrders] = useState(mockOrders);
  const [filter, setFilter] = useState("ALL");
  const [query, setQuery] = useState("");
  const [live, setLive] = useState(false);
  const [notice, setNotice] = useState("");
  async function refresh() {
    try {
      setOrders(await apiRequest("/orders"));
      setLive(true);
    } catch {
      setOrders(mockOrders);
      setLive(false);
    }
  }
  useEffect(() => {
    refresh();
  }, []);
  async function updateStatus(order, field, value) {
    const params = new URLSearchParams({ [field]: value });
    try {
      await apiRequest(`/orders/${order.id}/status?${params}`, {
        method: "PUT",
      });
      setOrders((current) =>
        current.map((item) =>
          item.id === order.id ? { ...item, [field]: value } : item,
        ),
      );
      setNotice(`Order #${order.id} updated.`);
    } catch {
      setNotice(
        "Could not update the order. Check that the API server is running.",
      );
    }
  }
  const visibleOrders = useMemo(
    () =>
      orders.filter((order) => {
        const userId = order.user?.id ?? order.userId;
        const matchesQuery =
          !query ||
          `${order.id} ${userId}`.toLowerCase().includes(query.toLowerCase());
        return (
          matchesQuery && (filter === "ALL" || order.deliveryStatus === filter)
        );
      }),
    [orders, query, filter],
  );
  const activeCount = orders.filter(
    (order) => order.deliveryStatus !== "DELIVERED",
  ).length;
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Sales · {live ? "Live data" : "Demo data"}</p>
          <h1>Orders</h1>
          <p className="page-subtitle">
            Track payments and move each order through delivery.
          </p>
        </div>
        <div className="header-metric">
          <strong>{activeCount}</strong>
          <span>in progress</span>
        </div>
      </header>
      {notice && (
        <div className="notice" role="status">
          {notice}
          <button onClick={() => setNotice("")} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
      <div className="toolbar">
        <label className="search-box">
          <span>⌕</span>
          <input
            placeholder="Search order or customer ID…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <select
          aria-label="Filter delivery status"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="ALL">All delivery statuses</option>
          {deliverySteps.map((status) => (
            <option key={status} value={status}>
              {pretty(status)}
            </option>
          ))}
        </select>
      </div>
      <div className="table-card">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Payment</th>
                <th>Delivery progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.map((order) => {
                const user = order.user;
                const userId = user?.id ?? order.userId;
                const step = deliverySteps.indexOf(order.deliveryStatus);
                return (
                  <tr key={order.id}>
                    <td>
                      <strong>#{order.id}</strong>
                      <small className="table-subline">Nestora order</small>
                    </td>
                    <td>{user?.name || `Customer #${userId ?? "—"}`}</td>
                    <td>
                      <select
                        aria-label={`Payment status for order ${order.id}`}
                        className={`status-select payment-${order.paymentStatus?.toLowerCase()}`}
                        value={order.paymentStatus}
                        onChange={(event) =>
                          updateStatus(
                            order,
                            "paymentStatus",
                            event.target.value,
                          )
                        }
                      >
                        <option value="UNPAID">Unpaid</option>
                        <option value="PAID">Paid</option>
                        <option value="FAILED">Failed</option>
                      </select>
                    </td>
                    <td>
                      <div
                        className="progress-track"
                        aria-label={`${Math.max(step, 0) + 1} of ${deliverySteps.length} delivery steps`}
                      >
                        {deliverySteps.map((item, index) => (
                          <span
                            key={item}
                            className={
                              index <= step
                                ? "progress-dot complete"
                                : "progress-dot"
                            }
                          />
                        ))}
                      </div>
                      <small className="table-subline">
                        {pretty(order.deliveryStatus)}
                      </small>
                    </td>
                    <td>
                      <select
                        aria-label={`Delivery status for order ${order.id}`}
                        className="status-select"
                        value={order.deliveryStatus}
                        onChange={(event) =>
                          updateStatus(
                            order,
                            "deliveryStatus",
                            event.target.value,
                          )
                        }
                      >
                        {deliverySteps.map((status) => (
                          <option key={status} value={status}>
                            {pretty(status)}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {visibleOrders.length === 0 && (
            <div className="empty-state">No orders match your search.</div>
          )}
        </div>
      </div>
    </div>
  );
}
