import { useStore } from "../store/useStore";
import { useState } from "react";

export default function Transactions() {
  const { transactions, role, addTransaction } = useStore();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("");

  let processed = transactions.filter((t) =>
    (t.category || "").toLowerCase().includes(search.toLowerCase())
  );

  if (filter) {
    processed = processed.filter((t) => t.type === filter);
  }

  const sorted = [...processed];

  if (sort === "amount") {
    sorted.sort((a, b) => b.amount - a.amount);
  } else if (sort === "date") {
    sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  const exportCSV = () => {
    if (sorted.length === 0) return;

    const csv = [
      ["Date", "Amount", "Category", "Type"],
      ...sorted.map((t) => [t.date, t.amount, t.category, t.type]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <div className="bg-white p-4 shadow rounded mt-4">
      <h2 className="text-lg font-bold mb-3">Transactions</h2>

      <div className="grid md:grid-cols-4 gap-2 mb-3">
        <input
          placeholder="Search"
          className="border p-2"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2"
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="border p-2"
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort</option>
          <option value="amount">By Amount</option>
          <option value="date">By Date</option>
        </select>

        <button
          onClick={exportCSV}
          className="bg-green-500 text-white px-2 py-1"
        >
          Export CSV
        </button>
      </div>

      {role === "admin" && (
        <button
          className="bg-blue-500 text-white px-3 py-1 mb-3"
          onClick={() =>
            addTransaction({
              date: "2026-03-10",
              amount: 1000,
              category: "Shopping",
              type: "expense",
            })
          }
        >
          Add Transaction
        </button>
      )}

      {sorted.length === 0 ? (
        <p className="text-center text-gray-500 text-sm">
          No transactions found
        </p>
      ) : (
        <table className="w-full border text-sm">
          <thead className="bg-gray-200">
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((t) => (
              <tr key={t.id} className="text-center border-t">
                <td>{t.date}</td>
                <td>₹{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}