import { memo } from "react";

function Summary({ total, count, byCategory }) {
  const top = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];

  return (
    <section className="summary">
      <div className="stat">
        <span>Total Spent</span>
        <strong>₹{total.toLocaleString("en-IN")}</strong>
      </div>
      <div className="stat">
        <span>Transactions</span>
        <strong>{count}</strong>
      </div>
      <div className="stat">
        <span>Top Category</span>
        <strong>{top ? top[0] : "—"}</strong>
      </div>
    </section>
  );
}

export default memo(Summary);