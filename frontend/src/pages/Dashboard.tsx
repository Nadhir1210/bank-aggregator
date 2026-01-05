import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { banksAPI, accountsAPI } from '../services/api';
import { TransactionForm } from '../components/TransactionForm';

interface Bank {
  id?: string;
  _id?: string;
  bankName: string;
  status?: string;
  createdAt: string;
}

interface Account {
  _id: string;
  accountName: string;
  accountNumber: string;
  accountType: string;
  balance: number;
  currency: string;
}

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [banks, setBanks] = useState<Bank[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddBank, setShowAddBank] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [bankForm, setBankForm] = useState({ bankName: 'BNA', institutionId: '', accessToken: '' });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [banksRes, accountsRes] = await Promise.all([
        banksAPI.list(),
        accountsAPI.list(),
      ]);
      setBanks(banksRes.data.bankConnections || []);
      setAccounts(accountsRes.data.accounts || []);
    } catch (err: any) {
      setError('Failed to load data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddBank = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await banksAPI.connect(bankForm);
      setShowAddBank(false);
      setBankForm({ bankName: 'BNA', institutionId: '', accessToken: '' });
      loadData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to connect bank');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">📊 Dashboard</h1>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Banks Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">🏦 Connected Banks</h2>
          <button
            onClick={() => setShowAddBank(!showAddBank)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            {showAddBank ? 'Cancel' : '+ Add Bank'}
          </button>
        </div>

        {showAddBank && (
          <div className="bg-blue-50 p-4 rounded-lg mb-4">
            <form onSubmit={handleAddBank} className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Bank Name</label>
                  <select
                    value={bankForm.bankName}
                    onChange={(e) => setBankForm({ ...bankForm, bankName: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                  >
                    <option>BNA</option>
                    <option>ATB</option>
                    <option>BIAT</option>
                    <option>Amen Bank</option>
                    <option>UIB</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Institution ID</label>
                  <input
                    type="text"
                    value={bankForm.institutionId}
                    onChange={(e) => setBankForm({ ...bankForm, institutionId: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Access Token</label>
                  <input
                    type="text"
                    value={bankForm.accessToken}
                    onChange={(e) => setBankForm({ ...bankForm, accessToken: e.target.value })}
                    className="w-full px-3 py-2 border rounded-lg"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Connect Bank
              </button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {banks.length === 0 ? (
            <p className="text-gray-500">No banks connected yet</p>
          ) : (
            banks.map((bank, idx) => (
              <button
                key={bank.id || bank._id || idx}
                onClick={() => navigate(`/bank/${bank.id || bank._id}`)}
                className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-600 hover:shadow-lg transition text-left"
              >
                <h3 className="font-bold text-lg mb-2">{bank.bankName}</h3>
                <p className="text-sm text-gray-600">
                  Status: <span className={`font-semibold ${bank.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                    {bank.status ? (bank.status.charAt(0).toUpperCase() + bank.status.slice(1)) : 'Connected'}
                  </span>
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Added: {new Date(bank.createdAt).toLocaleDateString()}
                </p>
                <div className="text-blue-600 text-sm font-semibold mt-3">View Details →</div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Accounts Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">💳 Accounts</h2>
          <button
            onClick={() => setIsFormOpen(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700"
          >
            + New Transaction
          </button>
        </div>

        <TransactionForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          onSuccess={() => {
            loadData();
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {accounts.length === 0 ? (
            <p className="text-gray-500">No accounts found</p>
          ) : (
            accounts.map((account) => (
              <button
                key={account._id}
                onClick={() => navigate(`/account/${account._id}`)}
                className="bg-white rounded-lg shadow p-4 border-l-4 border-green-600 hover:shadow-lg transition text-left"
              >
                <h3 className="font-bold text-lg mb-2">{account.accountName}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  Type: <span className="font-semibold capitalize">{account.accountType}</span>
                </p>
                <p className="text-2xl font-bold text-green-600 mb-2">
                  {account.balance} {account.currency}
                </p>
                <p className="text-xs text-gray-500">
                  {account.accountNumber}
                </p>
                <div className="text-green-600 text-sm font-semibold mt-3">View Details →</div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
