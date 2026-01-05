import React, { useState, useEffect } from 'react';
import { transactionsAPI } from '../services/api';

interface TransactionStats {
  totalDebit: number;
  totalCredit: number;
  netBalance: number;
  transactionCount: number;
  categoryWiseSpending?: Record<string, number>;
}

interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}

export const Statistics: React.FC = () => {
  const [stats, setStats] = useState<TransactionStats | null>(null);
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      setIsLoading(true);
      setError('');

      const res = await transactionsAPI.stats();
      const statsData = res.data.stats;

      setStats({
        totalDebit: statsData.totalDebit || 0,
        totalCredit: statsData.totalCredit || 0,
        netBalance: (statsData.totalCredit || 0) - (statsData.totalDebit || 0),
        transactionCount: statsData.transactionCount || 0,
        categoryWiseSpending: statsData.categoryWiseSpending || {}
      });

      // Generate mock monthly data (in real scenario, this would come from API)
      generateMonthlyData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load statistics');
    } finally {
      setIsLoading(false);
    }
  };

  const generateMonthlyData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const data = months.map(month => ({
      month,
      income: Math.random() * 5000 + 2000,
      expenses: Math.random() * 3000 + 1000
    }));
    setMonthlyData(data);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading statistics...</div>
      </div>
    );
  }

  const topCategories = stats?.categoryWiseSpending 
    ? Object.entries(stats.categoryWiseSpending)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
    : [];

  const maxMonthlyValue = Math.max(
    ...monthlyData.map(d => Math.max(d.income, d.expenses))
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Financial Statistics</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Total Income */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-2">Total Income</p>
              <p className="text-3xl font-bold text-green-600">
                ${stats?.totalCredit.toFixed(2) || '0.00'}
              </p>
            </div>
            <div className="text-5xl text-green-200">📈</div>
          </div>
        </div>

        {/* Total Expenses */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-2">Total Expenses</p>
              <p className="text-3xl font-bold text-red-600">
                ${stats?.totalDebit.toFixed(2) || '0.00'}
              </p>
            </div>
            <div className="text-5xl text-red-200">📉</div>
          </div>
        </div>

        {/* Net Balance */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-2">Net Balance</p>
              <p className={`text-3xl font-bold ${stats?.netBalance ?? 0 >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                ${stats?.netBalance.toFixed(2) || '0.00'}
              </p>
            </div>
            <div className="text-5xl">💰</div>
          </div>
        </div>

        {/* Total Transactions */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold mb-2">Total Transactions</p>
              <p className="text-3xl font-bold text-blue-600">
                {stats?.transactionCount || 0}
              </p>
            </div>
            <div className="text-5xl">📊</div>
          </div>
        </div>
      </div>

      {/* Monthly Trends Chart */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-2xl font-bold mb-6">Monthly Trends (Last 6 Months)</h2>
        <div className="flex items-end gap-4 justify-between h-64">
          {monthlyData.map((data, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center">
              <div className="w-full flex gap-1 items-end justify-center" style={{ height: '200px' }}>
                {/* Income Bar */}
                <div
                  style={{
                    height: `${(data.income / maxMonthlyValue) * 100}%`,
                    backgroundColor: '#10b981'
                  }}
                  className="w-1/3 rounded-t opacity-80"
                  title={`Income: $${data.income.toFixed(2)}`}
                />
                {/* Expenses Bar */}
                <div
                  style={{
                    height: `${(data.expenses / maxMonthlyValue) * 100}%`,
                    backgroundColor: '#ef4444'
                  }}
                  className="w-1/3 rounded-t opacity-80"
                  title={`Expenses: $${data.expenses.toFixed(2)}`}
                />
              </div>
              <p className="text-sm font-semibold text-gray-700 mt-2">{data.month}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-6 mt-6 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-600">Income</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-600">Expenses</span>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Top Spending Categories</h2>
        {topCategories.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No spending data available</p>
        ) : (
          <div className="space-y-4">
            {topCategories.map(([category, amount], idx) => {
              const maxAmount = Math.max(...topCategories.map(c => c[1]));
              const percentage = (amount / maxAmount) * 100;

              return (
                <div key={idx}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-800">{category}</span>
                    <span className="text-lg font-bold text-gray-900">${(amount as number).toFixed(2)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx]
                      }}
                      className="h-full rounded-full transition-all duration-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-gray-600 text-sm font-semibold mb-2">Average Transaction</p>
          <p className="text-2xl font-bold text-blue-600">
            ${stats?.transactionCount ? (((stats?.totalCredit ?? 0) + (stats?.totalDebit ?? 0)) / stats.transactionCount).toFixed(2) : '0.00'}
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <p className="text-gray-600 text-sm font-semibold mb-2">Savings Rate</p>
          <p className="text-2xl font-bold text-green-600">
            {stats && stats.totalCredit > 0 
              ? ((stats.netBalance / stats.totalCredit) * 100).toFixed(1)
              : '0'}%
          </p>
        </div>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <p className="text-gray-600 text-sm font-semibold mb-2">Expense Ratio</p>
          <p className="text-2xl font-bold text-purple-600">
            {stats && stats.totalCredit > 0 
              ? (((stats.totalDebit ?? 0) / stats.totalCredit) * 100).toFixed(1)
              : '0'}%
          </p>
        </div>
      </div>
    </div>
  );
};
