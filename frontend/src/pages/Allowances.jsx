import React, { useState, useEffect } from 'react';
import { allowanceAPI, usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function Allowances() {
  const [allowances, setAllowances] = useState([]);
  const [familyMembers, setFamilyMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    to_user_id: '',
    amount: '',
    memo: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [allowancesRes, membersRes] = await Promise.all([
        allowanceAPI.getAll(),
        usersAPI.getFamilyMembers()
      ]);
      setAllowances(allowancesRes.data);
      setFamilyMembers(membersRes.data.filter(m => m.id !== user?.id));
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await allowanceAPI.create({
        ...formData,
        to_user_id: parseInt(formData.to_user_id),
        amount: parseFloat(formData.amount)
      });
      setShowForm(false);
      setFormData({
        to_user_id: '',
        amount: '',
        memo: ''
      });
      loadData();
    } catch (error) {
      alert('용돈 지급에 실패했습니다.');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMemberName = (userId) => {
    const member = familyMembers.find(m => m.id === userId);
    return member ? member.name : '알 수 없음';
  };

  if (loading) {
    return <div className="text-center py-8">로딩 중...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">용돈 관리</h1>
        {user?.role === 'parent' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary"
          >
            {showForm ? '취소' : '용돈 지급하기'}
          </button>
        )}
      </div>

      {showForm && user?.role === 'parent' && (
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">용돈 지급</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                받는 사람
              </label>
              <select
                value={formData.to_user_id}
                onChange={(e) => setFormData({ ...formData, to_user_id: e.target.value })}
                className="input-field"
                required
              >
                <option value="">선택하세요</option>
                {familyMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name} ({member.role === 'parent' ? '부모' : '자녀'})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                금액
              </label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="input-field"
                placeholder="10000"
                required
                min="0"
                step="1000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                메모
              </label>
              <textarea
                value={formData.memo}
                onChange={(e) => setFormData({ ...formData, memo: e.target.value })}
                className="input-field"
                placeholder="용돈 지급 사유를 입력하세요"
                rows="3"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              지급하기
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <h2 className="text-xl font-bold text-gray-800 mb-4">용돈 내역</h2>
        {allowances.length === 0 ? (
          <p className="text-gray-500 text-center py-8">용돈 내역이 없습니다.</p>
        ) : (
          <div className="space-y-3">
            {allowances.map((allowance) => (
              <div
                key={allowance.id}
                className="flex justify-between items-center p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    {allowance.from_user_id === user?.id ? (
                      <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                        지급
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        수령
                      </span>
                    )}
                    <span className="text-gray-700">
                      {allowance.from_user_id === user?.id
                        ? `→ ${getMemberName(allowance.to_user_id)}`
                        : `← ${getMemberName(allowance.from_user_id)}`
                      }
                    </span>
                  </div>
                  <p className="text-gray-600 mt-2">{allowance.memo || '메모 없음'}</p>
                  <p className="text-sm text-gray-500 mt-1">{formatDate(allowance.created_at)}</p>
                </div>
                <div>
                  <p className={`font-bold text-lg ${
                    allowance.from_user_id === user?.id ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {allowance.from_user_id === user?.id ? '-' : '+'}
                    {formatCurrency(allowance.amount)}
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

export default Allowances;

