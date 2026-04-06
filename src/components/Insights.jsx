import { useStore } from "../store/useStore";

export default function Insights() {
  const { transactions } = useStore();

  const categorySpend = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      categorySpend[t.category] =
        (categorySpend[t.category] || 0) + t.amount;
    }
  });

  const topCategory = Object.keys(categorySpend)[0];

  return (
    <div className="bg-white p-4 shadow rounded mt-4">
      <h2 className="font-bold">Insights</h2>
      <p>Top spending category: {topCategory || "N/A"}</p>
    </div>
  );
}