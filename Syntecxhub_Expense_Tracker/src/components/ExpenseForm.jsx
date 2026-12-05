import { useState, useRef, useEffect, memo } from "react";
import { CATEGORIES } from "../constants";

const initialForm = {
  title: "",
  amount: "",
  category: CATEGORIES[0],
  date: new Date().toISOString().slice(0, 10),
};

function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const titleRef = useRef(null);
  const amountRef = useRef(null);

  // useRef: focus the title field on first load
  useEffect(() => {
    titleRef.current.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // useRef: move focus to the first invalid field
    if (!form.title.trim()) {
      setError("Please enter a title.");
      titleRef.current.focus();
      return;
    }
    if (!form.amount || Number(form.amount) <= 0) {
      setError("Please enter a valid amount.");
      amountRef.current.focus();
      return;
    }

    onAdd({ ...form, title: form.title.trim(), amount: Number(form.amount) });
    setForm(initialForm);
    setError("");
    titleRef.current.focus();
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>Add Expense</h2>

      <label>
        Title
        <input
          ref={titleRef}
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Lunch at canteen"
        />
      </label>

      <label>
        Amount (₹)
        <input
          ref={amountRef}
          name="amount"
          type="number"
          min="0"
          value={form.amount}
          onChange={handleChange}
          placeholder="0"
        />
      </label>

      <div className="row">
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
          />
        </label>
      </div>

      {error && <p className="error">{error}</p>}
      <button type="submit" className="btn-primary">
        + Add Expense
      </button>
    </form>
  );
}

export default memo(ExpenseForm);