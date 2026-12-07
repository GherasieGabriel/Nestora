import { mockAdmins } from "../data/mockData";

export default function AdminsPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Team</p>
          <h1>Admins</h1>
        </div>
        <button className="primary-btn">Add admin</button>
      </header>

      <div className="card-grid compact-grid">
        {mockAdmins.map((admin) => (
          <article key={admin.id} className="admin-card">
            <h3>{admin.name}</h3>
            <p>{admin.email}</p>
            <p>{admin.address}</p>
            <span className="badge alt">Level {admin.permissionLevel}</span>
            <small>{admin.positionName}</small>
          </article>
        ))}
      </div>
    </div>
  );
}
