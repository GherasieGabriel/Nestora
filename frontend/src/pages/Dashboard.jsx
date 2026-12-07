import StatCard from "../components/StatCard";
import {
  mockUsers,
  mockOrders,
  mockProducts,
  mockAdmins,
} from "../data/mockData";

export default function Dashboard() {
  return (
    <div className="page dashboard-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Dashboard</h1>
        </div>
      </header>

      <section className="stats-grid">
        <StatCard label="Users" value={mockUsers.length} accent="blue" />
        <StatCard label="Orders" value={mockOrders.length} accent="green" />
        <StatCard
          label="Products"
          value={mockProducts.length}
          accent="purple"
        />
        <StatCard label="Admins" value={mockAdmins.length} accent="orange" />
      </section>

      <section className="panel-grid">
        <div className="panel">
          <h2>Recent users</h2>
          <ul className="list">
            {mockUsers.map((user) => (
              <li key={user.id}>
                <span>{user.name}</span>
                <small>{user.email}</small>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel">
          <h2>Order status</h2>
          <ul className="list">
            {mockOrders.map((order) => (
              <li key={order.id}>
                <span>Order #{order.id}</span>
                <small>
                  {order.paymentStatus} • {order.deliveryStatus}
                </small>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
