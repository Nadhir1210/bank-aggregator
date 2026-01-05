import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { accountsAPI, transactionsAPI } from '../services/api';

interface Account {
  _id: string;
  accountName: string;
  accountType: string;
  currency: string;
  balance: number;
  availableBalance: number;
  accountNumber: string;
}

interface Transaction {
  _id: string;
  type: string;
  amount: number;
  description: string;
  date: string;
  status: string;
  categories?: string[];
}

export const AccountDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [account, setAccount] = useState<Account | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [formData, setFormData] = useState({ accountName: '', currency: '' });

  useEffect(() => {
    loadAccountDetail();
  }, [id]);

  const loadAccountDetail = async () => {
    try {
      setIsLoading(true);
      if (!id) return;

      const [accRes, txnRes] = await Promise.all([
        accountsAPI.get(id),
        transactionsAPI.list({ page: 1, limit: 50 })
      ]);

      setAccount(accRes.data.account);
      setFormData({
        accountName: accRes.data.account.accountName,
        currency: accRes.data.account.currency
      });

      // All returned transactions are for this account
      setTransactions(txnRes.data.transactions || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load account');
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (!id) return;
      await accountsAPI.update(id, formData);
      setShowUpdateForm(false);
      loadAccountDetail();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update account');
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Are you sure you want to delete this account?')) return;
    try {
      if (!id) return;
      await accountsAPI.delete(id);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete account');
    }
  };

  if (isLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (!account) return <div className="flex items-center justify-center min-h-screen">Account not found</div>;

  const debitTransactions = transactions.filter(t => t.type === 'debit');
  const creditTransactions = transactions.filter(t => t.type === 'credit');
  const totalDebits = debitTransactions.reduce((sum, t) => sum + t.amount, 0);
  const totalCredits = creditTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/dashboard')}
        className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
      >
        ← Back to Dashboard
      </button>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Account Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6 mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">{account.accountName}</h1>
            <p className="text-blue-100">Account Type: {account.accountType}</p>
            <p className="text-blue-100">Number: {account.accountNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 mb-2">Balance</p>
            <p className="text-5xl font-bold">{account.balance.toFixed(2)} {account.currency}</p>
            <p className="text-blue-100 mt-2">Available: {account.availableBalance.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setShowUpdateForm(!showUpdateForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          {showUpdateForm ? 'Cancel' : 'Edit Account'}
        </button>
        <button
          onClick={handleDeleteAccount}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
        >
          Delete Account
        </button>
      </div>

      {/* Update Form */}
      {showUpdateForm && (
        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <h3 className="text-xl font-bold mb-4">Update Account</h3>
          <form onSubmit={handleUpdateAccount} className="space-y-4">
            <div>
              <label className="block font-semibold mb-2">Account Name</label>
              <input
                type="text"
                value={formData.accountName}
                onChange={(e) => setFormData({ ...formData, accountName: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-2">Currency</label>
              <select
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="TND">TND</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Update Account
            </button>
          </form>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-gray-600 text-sm">Total Debits</p>
          <p className="text-2xl font-bold text-red-600">{totalDebits.toFixed(2)} {account.currency}</p>
          <p className="text-gray-500 text-xs mt-2">{debitTransactions.length} transactions</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-gray-600 text-sm">Total Credits</p>
          <p className="text-2xl font-bold text-green-600">{totalCredits.toFixed(2)} {account.currency}</p>
          <p className="text-gray-500 text-xs mt-2">{creditTransactions.length} transactions</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <p className="text-gray-600 text-sm">Net</p>
          <p className={`text-2xl font-bold ${(totalCredits - totalDebits) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {(totalCredits - totalDebits).toFixed(2)} {account.currency}
          </p>
          <p className="text-gray-500 text-xs mt-2">Total transactions: {transactions.length}</p>
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Description</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center text-gray-500">
                    No transactions yet
                  </td>
                </tr>
              ) : (
                transactions.map((txn) => (
                  <tr key={txn._id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-3 text-sm">{new Date(txn.date).toLocaleDateString()}</td>
                    <td className="px-6 py-3 text-sm">{txn.description}</td>
                    <td className="px-6 py-3 text-sm">
                      <span className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
                        txn.type === 'debit' ? 'bg-red-500' : 'bg-green-500'
                      }`}>
                        {txn.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-sm font-semibold">
                      {txn.type === 'debit' ? '-' : '+'}{txn.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-3 text-sm">
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs">
                        {txn.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
