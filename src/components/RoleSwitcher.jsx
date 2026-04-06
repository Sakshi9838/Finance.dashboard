import { useStore } from "../store/useStore";

export default function RoleSwitcher() {
  const { role, setRole } = useStore();

  return (
    <div className="flex justify-end mb-4">
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border px-3 py-2 rounded"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}