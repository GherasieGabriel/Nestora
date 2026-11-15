export default function StatCard({ label, value, accent = 'blue' }) {
  return (
    <div className="stat-card">
      <div className={`stat-accent ${accent}`}></div>
      <div>
        <p>{label}</p>
        <h3>{value}</h3>
      </div>
    </div>
  );
}
