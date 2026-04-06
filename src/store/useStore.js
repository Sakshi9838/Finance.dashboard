import { create } from "zustand";

const storedTransactions = JSON.parse(localStorage.getItem("transactions"));

export const useStore = create((set) => ({
  role: "viewer",
  setRole: (role) => set({ role }),

  transactions: storedTransactions || [
    { id: 1, date: "2026-03-01", amount: 5000, category: "Salary", type: "income" },
    { id: 2, date: "2026-03-02", amount: 1200, category: "Food", type: "expense" },
    { id: 3, date: "2026-03-03", amount: 800, category: "Transport", type: "expense" },
  ],

  addTransaction: (txn) =>
    set((state) => {
      const updatedTransactions = [
        ...state.transactions,
        { ...txn, id: Date.now() },
      ];

      localStorage.setItem("transactions", JSON.stringify(updatedTransactions));

      return { transactions: updatedTransactions };
    }),
}));