import { useStore } from "../store/useStore";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function Dashboard() {
  const { transactions } = useStore();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  const categoryData = Object.values(
    transactions.reduce((acc, t) => {
      if (t.type === "expense") {
        acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
        acc[t.category].value += t.amount;
      }
      return acc;
    }, {})
  );

  return (
    <div className="space-y-4">
      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Balance" value={balance} />
        <Card title="Income" value={income} />
        <Card title="Expenses" value={expenses} />
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-4">
        <LineChart width={300} height={200} data={transactions}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line dataKey="amount" />
        </LineChart>

        <PieChart width={300} height={200}>
          <Pie data={categoryData} dataKey="value" nameKey="name" />
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-4 shadow rounded">
      <p>{title}</p>
      <h2 className="text-xl font-bold">₹{value}</h2>
    </div>
  );
}