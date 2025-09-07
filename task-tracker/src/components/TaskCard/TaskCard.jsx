import "./TaskCard.css";

export default function TaskCard({ id, name, status, importance }) {
  return (
    <button id="task-card">
      <div className="header-container">
        <span className="id">RAZRABOTKA-{id}</span>
        <span className="importance">
          <strong>{importance}</strong>
        </span>
      </div>
      <div className="name">{name}</div>
      <button className="status">{status}</button>
    </button>
  );
}
