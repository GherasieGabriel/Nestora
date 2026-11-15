import { mockUsers } from '../data/mockData';

export default function UsersPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Management</p>
          <h1>Users</h1>
        </div>
        <button className="primary-btn">Add user</button>
      </header>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
