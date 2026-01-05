import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { banksAPI, accountsAPI } from '../services/api';

interface Bank {
  id: string;
  bankName: string;
  institutionId: string;
  status?: string;
  createdAt: string;
}

interface Account {
  _id: string;
  accountName: string;
  accountType: string;
  balance: number;
  currency: string;
}

export const BankDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [bank, setBank] = useState<Bank | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingBank, setEditingBank] = useState(false);
  const [formData, setFormData] = useState({
    institutionId: '',
    accessToken: ''
  });
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    loadBankDetails();
  }, [id]);

  const loadBankDetails = async () => {
    try {
      setIsLoading(true);
      setError('');
      
      if (!id) {
        setError('Bank ID not found');
        return;
      }

      const [bankRes, accRes] = await Promise.all([
        banksAPI.get(id),
        accountsAPI.list()
      ]);

      setBank(bankRes.data.bank);
      setFormData({
        institutionId: bankRes.data.bank.institutionId || '',
        accessToken: ''
      });

      // Filter accounts for this bank
      const bankAccounts = accRes.data.accounts?.filter(
        (acc: Account) => acc.accountName && acc.accountName.toLowerCase().includes(bankRes.data.bank.bankName.toLowerCase())
      ) || [];
      setAccounts(bankAccounts);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load bank details');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSync = async () => {
    try {
      setIsSyncing(true);
      setError('');
      await banksAPI.sync(id!);
      setError('');
      setTimeout(() => {
        loadBankDetails();
      }, 1000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to sync bank');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this bank connection?')) {
      return;
    }

    try {
      setIsLoading(true);
      await banksAPI.disconnect(id!);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete bank');
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl text-gray-600">Loading bank details...</div>
      </div>
    );
  }

  if (!bank) {
    return (
      <div className="p-6">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-blue-600 hover:text-blue-800 mb-4"
        >
          ← Back to Dashboard
        </button>
        <div className="text-red-600 text-lg">Bank not found</div>
      </div>
    );
  }

  const totalBalance = accounts.reduce((sum, acc) => sum + (acc.balance || 0), 0);
  const statusColor = bank.status === 'active' ? 'text-green-600' : 'text-red-600';

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <button
        onClick={() => navigate('/dashboard')}
        className="text-blue-600 hover:text-blue-800 mb-6 flex items-center gap-2"
      >
        ← Back to Dashboard
      </button>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* Bank Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-lg p-8 mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">{bank.bankName}</h1>
            <div className="space-y-1 text-blue-100">
              <p>Institution ID: {bank.institutionId}</p>
              <p className={`font-semibold ${statusColor}`}>
                Status: {bank.status ? (bank.status.charAt(0).toUpperCase() + bank.status.slice(1)) : 'Connected'}
              </p>
              <p>Connected: {new Date(bank.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold mb-2">${totalBalance.toFixed(2)}</div>
            <p className="text-blue-100">Total Balance</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={handleSync}
          disabled={isSyncing}
          className="px-6 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 disabled:bg-gray-400"
        >
          {isSyncing ? 'Syncing...' : 'Sync Now'}
        </button>
        <button
          onClick={() => setEditingBank(!editingBank)}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
        >
          {editingBank ? 'Cancel' : 'Edit'}
        </button>
        <button
          onClick={handleDelete}
          className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700"
        >
          Disconnect
        </button>
      </div>

      {/* Edit Form */}
      {editingBank && (
        <div className="bg-white border border-gray-200 rounded-lg shadow p-6 mb-8">
          <h3 className="text-xl font-bold mb-4">Edit Bank Connection</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Institution ID</label>
              <input
                type="text"
                value={formData.institutionId}
                onChange={(e) => setFormData({ ...formData, institutionId: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Access Token</label>
              <input
                type="password"
                value={formData.accessToken}
                onChange={(e) => setFormData({ ...formData, accessToken: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter new access token"
              />
            </div>
          </div>
        </div>
      )}

      {/* Linked Accounts */}
      <div className="bg-white border border-gray-200 rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold">Linked Accounts ({accounts.length})</h2>
        </div>

        {accounts.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No accounts linked to this bank yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Account Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Currency</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Balance</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {accounts.map(account => (
                  <tr key={account._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <button
                        onClick={() => navigate(`/account/${account._id}`)}
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        {account.accountName}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
                        {account.accountType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{account.currency}</td>
                    <td className="px-6 py-4 text-right font-semibold">${account.balance?.toFixed(2) || '0.00'}</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => navigate(`/account/${account._id}`)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        View →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
