import { memo } from "react";

const EMOJI = {
  Food: "🍔",
  Travel: "🚌",
  Shopping: "🛍️",
  Bills: "🧾",
  Other: "📦",
};

function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="status">No expenses yet. Add your first one!</p>;
  }

  return (
    <ul className="list">
      {expenses.map((e) => (
        <li key={e.id} className="item">
          <span className="icon">{EMOJI[e.category] || "📦"}</span>
          <div className="info">
            <strong>{e.title}</strong>
            <small>
              {e.category} • {e.date}
            </small>
          </div>
          <span className="amount">₹{e.amount.toLocaleString("en-IN")}</span>
          <button
            className="btn-delete"
            onClick={() => onDelete(e.id)}
            aria-label={`Delete ${e.title}`}
          >
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

export default memo(ExpenseList);
