import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from "../utils/storage";

const FinanceContext = createContext();


const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
};

const getMonthKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

const getCurrentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const getPreviousMonth = (monthKey) => {
  const [year, month] = monthKey.split("-").map(Number);
  const d = new Date(year, month - 2, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};



const createSeedData = () => {
  const currentMonth = getCurrentMonth();
  const prevMonth = getPreviousMonth(currentMonth);
  const [curYear, curMon] = currentMonth.split("-").map(Number);
  const [prevYear, prevMon] = prevMonth.split("-").map(Number);

  const categories = [
    { id: "cat_1", name: "Ăn uống", limit: 3000000 },
    { id: "cat_2", name: "Di chuyển", limit: 1500000 },
    { id: "cat_3", name: "Mua sắm", limit: 2000000 },
    { id: "cat_4", name: "Giải trí", limit: 1000000 },
    { id: "cat_5", name: "Hóa đơn", limit: 2000000 },
    { id: "cat_6", name: "Lương", limit: 0 },
  ];

  const transactions = [
    // Current month transactions
    { id: generateId(), amount: 15000000, type: "income", categoryId: "cat_6", note: "Lương tháng " + curMon, date: new Date(curYear, curMon - 1, 5, 9, 0).toISOString() },
    { id: generateId(), amount: 850000, type: "expense", categoryId: "cat_1", note: "Đi ăn nhà hàng", date: new Date(curYear, curMon - 1, 7, 12, 30).toISOString() },
    { id: generateId(), amount: 200000, type: "expense", categoryId: "cat_2", note: "Grab đi làm", date: new Date(curYear, curMon - 1, 8, 8, 15).toISOString() },
    { id: generateId(), amount: 1500000, type: "expense", categoryId: "cat_3", note: "Mua quần áo", date: new Date(curYear, curMon - 1, 10, 15, 0).toISOString() },
    { id: generateId(), amount: 350000, type: "expense", categoryId: "cat_4", note: "Xem phim + bắp nước", date: new Date(curYear, curMon - 1, 12, 19, 30).toISOString() },
    { id: generateId(), amount: 1200000, type: "expense", categoryId: "cat_5", note: "Tiền điện nước", date: new Date(curYear, curMon - 1, 15, 10, 0).toISOString() },
    { id: generateId(), amount: 500000, type: "expense", categoryId: "cat_1", note: "Mua thực phẩm tuần", date: new Date(curYear, curMon - 1, 16, 17, 0).toISOString() },
    { id: generateId(), amount: 2000000, type: "income", categoryId: "cat_6", note: "Freelance thiết kế", date: new Date(curYear, curMon - 1, 18, 14, 0).toISOString() },

    // Previous month transactions
    { id: generateId(), amount: 15000000, type: "income", categoryId: "cat_6", note: "Lương tháng " + prevMon, date: new Date(prevYear, prevMon - 1, 5, 9, 0).toISOString() },
    { id: generateId(), amount: 1200000, type: "expense", categoryId: "cat_1", note: "Ăn uống cả tháng", date: new Date(prevYear, prevMon - 1, 10, 12, 0).toISOString() },
    { id: generateId(), amount: 600000, type: "expense", categoryId: "cat_2", note: "Xăng xe + Grab", date: new Date(prevYear, prevMon - 1, 12, 8, 0).toISOString() },
    { id: generateId(), amount: 2500000, type: "expense", categoryId: "cat_3", note: "Mua đồ điện tử", date: new Date(prevYear, prevMon - 1, 15, 16, 0).toISOString() },
    { id: generateId(), amount: 800000, type: "expense", categoryId: "cat_4", note: "Karaoke + cafe", date: new Date(prevYear, prevMon - 1, 20, 20, 0).toISOString() },
    { id: generateId(), amount: 1500000, type: "expense", categoryId: "cat_5", note: "Tiền điện nước internet", date: new Date(prevYear, prevMon - 1, 22, 10, 0).toISOString() },
    { id: generateId(), amount: 3000000, type: "income", categoryId: "cat_6", note: "Thưởng dự án", date: new Date(prevYear, prevMon - 1, 25, 9, 0).toISOString() },
  ];

  return { categories, transactions, budget: 8000000 };
};

export const FinanceProvider = ({ children }) => {
  const [categories, setCategories] = useState(() => {
    const stored = loadFromStorage(STORAGE_KEYS.CATEGORIES, null);
    if (stored) return stored;
    const seed = createSeedData();
    saveToStorage(STORAGE_KEYS.CATEGORIES, seed.categories);
    saveToStorage(STORAGE_KEYS.TRANSACTIONS, seed.transactions);
    saveToStorage(STORAGE_KEYS.BUDGET, seed.budget);
    return seed.categories;
  });

  const [transactions, setTransactions] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.TRANSACTIONS, []);
  });

  const [budgetTotal, setBudgetTotalState] = useState(() => {
    return loadFromStorage(STORAGE_KEYS.BUDGET, 8000000);
  });

  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth);

  // Persist to localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
  }, [categories]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TRANSACTIONS, transactions);
  }, [transactions]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BUDGET, budgetTotal);
  }, [budgetTotal]);

  // Filtered transactions for selected month
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => getMonthKey(t.date) === selectedMonth)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, selectedMonth]);

  // Computed totals
  const totalIncome = useMemo(() => {
    return filteredTransactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [filteredTransactions]);

  const totalExpense = useMemo(() => {
    return filteredTransactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
  }, [filteredTransactions]);

  const balance = useMemo(() => {
    return totalIncome - totalExpense;
  }, [totalIncome, totalExpense]);

  // Category spending map for selected month
  const categorySpending = useMemo(() => {
    const map = {};
    filteredTransactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.categoryId] = (map[t.categoryId] || 0) + t.amount;
      });
    return map;
  }, [filteredTransactions]);

  // Get all unique months from transactions
  const availableMonths = useMemo(() => {
    const months = new Set(transactions.map((t) => getMonthKey(t.date)));
    months.add(getCurrentMonth());
    return Array.from(months).sort().reverse();
  }, [transactions]);

  // Transaction CRUD
  const addTransaction = useCallback((data) => {
    const newTransaction = {
      id: generateId(),
      amount: Math.abs(Number(data.amount)),
      type: data.type,
      categoryId: data.categoryId,
      note: data.note || "",
      date: data.date || new Date().toISOString(),
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Category CRUD
  const addCategory = useCallback((name, limit) => {
    const newCategory = {
      id: generateId(),
      name: name.trim(),
      limit: Math.abs(Number(limit)) || 0,
    };
    setCategories((prev) => [...prev, newCategory]);
  }, []);

  const updateCategory = useCallback((id, name, limit) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, name: name.trim(), limit: Math.abs(Number(limit)) || 0 }
          : c
      )
    );
  }, []);

  const deleteCategory = useCallback(
    (id) => {
      // Cascade delete: Xóa danh mục và tất cả giao dịch liên quan
      setCategories((prev) => prev.filter((c) => c.id !== id));
      setTransactions((prev) => prev.filter((t) => t.categoryId !== id));
      return { success: true };
    },
    []
  );

  const clearCategoryMonthData = useCallback((categoryId, monthKey) => {
    setTransactions((prev) => 
      prev.filter((t) => !(t.categoryId === categoryId && getMonthKey(t.date) === monthKey))
    );
  }, []);

  const setBudgetTotal = useCallback((amount) => {
    setBudgetTotalState(Math.abs(Number(amount)) || 0);
  }, []);

  // Get spending data for a specific month (for summary table)
  const getMonthSpending = useCallback(
    (monthKey) => {
      const monthTx = transactions.filter(
        (t) => getMonthKey(t.date) === monthKey && t.type === "expense"
      );
      const map = {};
      let total = 0;
      monthTx.forEach((t) => {
        map[t.categoryId] = (map[t.categoryId] || 0) + t.amount;
        total += t.amount;
      });
      return { spending: map, total };
    },
    [transactions]
  );

  const getMonthIncome = useCallback(
    (monthKey) => {
      return transactions
        .filter((t) => getMonthKey(t.date) === monthKey && t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);
    },
    [transactions]
  );

  const value = useMemo(
    () => ({
      categories,
      transactions,
      filteredTransactions,
      selectedMonth,
      budgetTotal,
      totalIncome,
      totalExpense,
      balance,
      categorySpending,
      availableMonths,
      addTransaction,
      deleteTransaction,
      addCategory,
      updateCategory,
      deleteCategory,
      clearCategoryMonthData,
      setSelectedMonth,
      setBudgetTotal,
      getMonthSpending,
      getMonthIncome,
    }),
    [
      categories,
      transactions,
      filteredTransactions,
      selectedMonth,
      budgetTotal,
      totalIncome,
      totalExpense,
      balance,
      categorySpending,
      availableMonths,
      addTransaction,
      deleteTransaction,
      addCategory,
      updateCategory,
      deleteCategory,
      clearCategoryMonthData,
      getMonthSpending,
      getMonthIncome,
    ]
  );

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance must be used within a FinanceProvider");
  }
  return context;
};

export { getCurrentMonth, getPreviousMonth, getMonthKey };
