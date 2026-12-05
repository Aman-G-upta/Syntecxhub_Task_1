import { useState, useEffect, useMemo, useCallback } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import { CATEGORIES } from "./constants";
import "./App.css";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  // useEffect: fetch initial data from a mock API
  useEffect(() => {
    const controller = new AbortController();

    const loadExpenses = async () => {
      try {
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch expenses");
        const data = await res.json();

        // Map mock posts into expense objects
        const mapped = data.map((p) => ({
          id: `api-${p.id}`,
          title: p.title.split(" ").slice(0, 3).join(" "),
          amount: ((p.id * 137) % 900) + 100,
          category: CATEGORIES[p.id % CATEGORIES.length],
          date: new Date(Date.now() - p.id * 86400000)
            .toISOString()
            .slice(0, 10),
        }));
        setExpenses(mapped);
        setLoading(false);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      }
    };

    loadExpenses();
    return () => controller.abort();
  }, []);

  // useCallback: stable function references so memoized children don't re-render
  const addExpense = useCallback((expense) => {
    setExpenses((prev) => [{ ...expense, id: crypto.randomUUID() }, ...prev]);
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // useMemo: derived values only recalculate when dependencies change
  const filteredExpenses = useMemo(
    () =>
      filter === "All"
        ? expenses
        : expenses.filter((e) => e.category === filter),
    [expenses, filter]
  );

  const total = useMemo(
    () => filteredExpenses.reduce((sum, e) => sum + e.amount, 0),
    [filteredExpenses]
  );

  const byCategory = useMemo(() => {
    const totals = {};
    expenses.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    return totals;
  }, [expenses]);

  return (
    <div className="app">
      <header className="header">
        <h1>💸 Expense Tracker</h1>
        <p>Track every rupee, stay in control.</p>
      </header>

      <Summary
        total={total}
        count={filteredExpenses.length}
        byCategory={byCategory}
      />

      <main className="layout">
        <ExpenseForm onAdd={addExpense} />

        <section className="card">
          <div className="list-header">
            <h2>Expenses</h2>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              aria-label="Filter by category"
            >
              <option>All</option>
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {loading && <p className="status">Loading expenses…</p>}
          {error && <p className="status error">⚠️ {error}</p>}
          {!loading && !error && (
            <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
          )}
        </section>
      </main>
    </div>
  );
}