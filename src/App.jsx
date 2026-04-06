import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleSwitcher from "./components/RoleSwitcher";

export default function App() {
  return (
    <div className="min-h-screen p-4 bg-gray-100">
      <RoleSwitcher />
      <Dashboard />
      <Transactions />
      <Insights />
    </div>
  );
}