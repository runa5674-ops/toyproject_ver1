import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { balanceAPI, transactionAPI, allowanceAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const [balance, setBalance] = useState(null);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [recentAllowances, setRecentAllowances] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [balanceRes, transactionsRes, allowancesRes] = await Promise.all([
        balanceAPI.get(),
        transactionAPI.getAll({ limit: 5 }),
        allowanceAPI.getAll({ limit: 5 })
      ]);

      setBalance(balanceRes.data);
      setRecentTransactions(transactionsRes.data);
      setRecentAllowances(allowancesRes.data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ko-KR');
  };

  if (loading) {
    return <div className="text-center py-8">로딩 중...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">대시보드</h1>
        <p className="text-gray-600 mt-1">안녕하세요, {user?.name}님!</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <h3 className="text-lg font-medium opacity-90">현재 잔액</h3>
          <p className="text-3xl font-bold mt-2">
            {formatCurrency(balance?.current_balance || 0)}
          </p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <h3 className="text-lg font-medium opacity-90">총 수입</h3>
          <p className="text-3xl font-bold mt-2">
            {formatCurrency(balance?.total_income || 0)}
          </p>
        </div>
        <div className="card bg-gradient-to-br from-red-500 to-red-600 text-white">
          <h3 className="text-lg font-medium opacity-90">총 지출</h3>
          <p className="text-3xl font-bold mt-2">
            {formatCurrency(balance?.total_expenses || 0)}
          </p>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">최근 지출</h2>
          <Link to="/transactions" className="text-blue-600 hover:text-blue-700">
            전체 보기 →
          </Link>
        </div>
        {recentTransactions.length === 0 ? (
          <p className="text-gray-500 text-center py-4">지출 내역이 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">{transaction.category}</p>
                  <p className="text-sm text-gray-600">{transaction.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-red-600">
                    -{formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formatDate(transaction.transaction_date)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Allowances */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">최근 용돈</h2>
          {user?.role === 'parent' && (
            <Link to="/allowances" className="text-blue-600 hover:text-blue-700">
              전체 보기 →
            </Link>
          )}
        </div>
        {recentAllowances.length === 0 ? (
          <p className="text-gray-500 text-center py-4">용돈 내역이 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {recentAllowances.map((allowance) => (
              <div
                key={allowance.id}
                className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-800">용돈</p>
                  <p className="text-sm text-gray-600">{allowance.memo || '메모 없음'}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">
                    +{formatCurrency(allowance.amount)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formatDate(allowance.created_at)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;

