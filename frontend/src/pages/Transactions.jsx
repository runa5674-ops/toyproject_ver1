import React, { useState, useEffect } from 'react';
import { transactionAPI } from '../services/api';
import ReactECharts from 'echarts-for-react';
import { 
  FaHeart, FaMagnifyingGlass, FaPlus, FaBurger, FaBusSimple, 
  FaPenRuler, FaBagShopping, FaPen, FaList,
  FaCandyCane, FaPencil, FaTrain
} from 'react-icons/fa6';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    category: '식비',
    amount: '',
    description: '',
    transaction_date: new Date().toISOString().split('T')[0]
  });

  const categories = [
    { name: '식비', icon: <FaBurger />, color: 'orange' },
    { name: '간식', icon: <FaCandyCane />, color: 'pink' },
    { name: '학용품', icon: <FaPenRuler />, color: 'purple' },
    { name: '교통', icon: <FaBusSimple />, color: 'blue' },
    { name: '쇼핑', icon: <FaBagShopping />, color: 'rose' },
    { name: '기타', icon: <FaPencil />, color: 'gray' }
  ];

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const response = await transactionAPI.getAll();
      setTransactions(response.data);
    } catch (error) {
      console.error('Failed to load transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await transactionAPI.create({
        ...formData,
        amount: parseFloat(formData.amount),
        transaction_date: new Date(formData.transaction_date).toISOString()
      });
      setShowForm(false);
      setFormData({
        category: '식비',
        amount: '',
        description: '',
        transaction_date: new Date().toISOString().split('T')[0]
      });
      loadTransactions();
    } catch (error) {
      alert('지출 기록에 실패했습니다.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('이 지출을 삭제하시겠습니까?')) {
      try {
        await transactionAPI.delete(id);
        loadTransactions();
      } catch (error) {
        alert('삭제에 실패했습니다.');
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('ko-KR').format(amount) + '원';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const period = hours >= 12 ? '오후' : '오전';
    const displayHours = hours > 12 ? hours - 12 : hours;
    
    return {
      full: `${month}월 ${day}일`,
      time: `${period} ${displayHours}:${minutes.toString().padStart(2, '0')}`
    };
  };

  const getCategoryIcon = (categoryName) => {
    const category = categories.find(cat => cat.name === categoryName);
    return category || { icon: <FaPencil />, color: 'gray' };
  };

  const getColorClasses = (color) => {
    const colorMap = {
      orange: { bg: 'bg-orange-100', text: 'text-orange-400' },
      pink: { bg: 'bg-pink-100', text: 'text-pink-400' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-400' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-400' },
      rose: { bg: 'bg-rose-100', text: 'text-rose-400' },
      gray: { bg: 'bg-gray-100', text: 'text-gray-400' }
    };
    return colorMap[color] || colorMap.gray;
  };

  // 카테고리별 통계 계산
  const getCategoryStats = () => {
    const stats = {};
    transactions.forEach(t => {
      stats[t.category] = (stats[t.category] || 0) + t.amount;
    });
    return stats;
  };

  const getTotalExpense = () => {
    return transactions.reduce((sum, t) => sum + t.amount, 0);
  };

  // 차트 데이터
  const getChartOption = () => {
    const stats = getCategoryStats();
    const colorPalette = ['#FB923C', '#F472B6', '#60A5FA', '#C084FC', '#FB7185', '#9CA3AF'];
    
    return {
      color: colorPalette,
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderColor: '#FECDD3',
        textStyle: { color: '#4A4A4A' },
        formatter: '{b}: <br/><b>{c}원</b> ({d}%)'
      },
      legend: {
        bottom: '0',
        left: 'center',
        icon: 'circle',
        itemWidth: 8,
        itemHeight: 8,
        textStyle: {
          fontSize: 11,
          color: '#9ca3af'
        }
      },
      series: [
        {
          name: '지출 분석',
          type: 'pie',
          radius: ['45%', '70%'],
          center: ['50%', '45%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#ffffff',
            borderWidth: 3
          },
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            scale: true,
            scaleSize: 5,
            label: {
              show: true,
              fontSize: '14',
              fontWeight: 'bold',
              color: '#FB7185',
              formatter: '{b}\n{d}%'
            }
          },
          labelLine: {
            show: false
          },
          data: Object.entries(stats).map(([name, value]) => ({ value, name }))
        }
      ]
    };
  };

  // 날짜별로 그룹화
  const groupByDate = () => {
    const grouped = {};
    transactions.forEach(t => {
      const dateKey = new Date(t.transaction_date).toLocaleDateString('ko-KR');
      if (!grouped[dateKey]) grouped[dateKey] = [];
      grouped[dateKey].push(t);
    });
    return grouped;
  };

  const filteredTransactions = transactions.filter(t => {
    const matchCategory = selectedCategory === '전체' || t.category === selectedCategory;
    const matchSearch = t.description?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       t.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-theme-bg">
        <div className="text-theme-main font-bold text-xl">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF5F7] to-[#FFF0F5] p-8">
      {/* Header Section */}
      <header className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            지출 내역 <span className="text-theme-main">.</span>
          </h1>
          <p className="text-gray-400 mt-2 text-sm">어디에 용돈을 썼는지 확인하고 예쁘게 관리해보세요!</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-white pl-4 pr-2 py-2 rounded-full border border-rose-100 flex items-center shadow-sm hover:shadow-md transition-shadow">
            <input 
              type="text" 
              placeholder="지출 검색..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent outline-none text-sm text-gray-600 w-48 placeholder-gray-300"
            />
            <button className="w-8 h-8 bg-theme-main rounded-full text-white flex items-center justify-center hover:bg-theme-dark transition-colors">
              <FaMagnifyingGlass className="text-xs" />
            </button>
          </div>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2 bg-theme-main text-white rounded-full font-medium hover:bg-theme-dark shadow-lg shadow-rose-300/50 transition-all text-sm flex items-center gap-2"
          >
            <FaPlus /> {showForm ? '취소' : '지출 기록하기'}
          </button>
        </div>
      </header>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">새 지출 기록</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">카테고리</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300"
                  required
                >
                  {categories.map((cat) => (
                    <option key={cat.name} value={cat.name}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">금액</label>
                <input
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full px-4 py-3 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300"
                  placeholder="10000"
                  required
                  min="0"
                  step="100"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">날짜</label>
                <input
                  type="date"
                  value={formData.transaction_date}
                  onChange={(e) => setFormData({ ...formData, transaction_date: e.target.value })}
                  className="w-full px-4 py-3 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">메모</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-rose-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300"
                  placeholder="무엇을 샀나요?"
                  rows="3"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-2xl font-medium hover:bg-gray-200 transition-colors"
                >
                  취소
                </button>
                <button 
                  type="submit" 
                  className="flex-1 px-4 py-3 bg-theme-main text-white rounded-2xl font-bold hover:bg-theme-dark shadow-lg shadow-rose-300/50 transition-all"
                >
                  기록하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <section className="grid grid-cols-4 gap-6 mb-8">
        <div className="col-span-1 bg-white p-6 rounded-3xl shadow-soft flex flex-col justify-center items-center border border-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-rose-50 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-rose-100"></div>
          <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-3 z-10">TOTAL</span>
          <div className="text-2xl font-bold text-gray-800 z-10">{transactions.length}건</div>
          <div className="text-xs text-rose-400 mt-2 font-medium z-10">지출 내역</div>
        </div>
        
        <div className="col-span-3 bg-gradient-to-r from-rose-400 to-orange-300 p-6 rounded-3xl shadow-lg shadow-rose-200 text-white flex items-center justify-between relative overflow-hidden">
          <div className="z-10">
            <div className="text-rose-50 text-sm font-medium mb-2 flex items-center gap-2">
              💰 이번 달 총 지출
            </div>
            <div className="text-5xl font-bold tracking-tight">
              {getTotalExpense().toLocaleString()} <span className="text-2xl font-normal opacity-80">원</span>
            </div>
          </div>
          <div className="z-10 text-right">
            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl text-sm font-medium inline-flex items-center mb-2 border border-white/30">
              👍 참 잘했어요!
            </div>
            <div className="text-rose-50 text-xs opacity-90">예산 내에서 알뜰하게 사용하고 있어요.</div>
          </div>
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute top-10 left-40 w-20 h-20 bg-yellow-300/20 rounded-full blur-xl"></div>
        </div>
      </section>

      {/* Content Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: History List */}
        <div className="col-span-8 space-y-6">
          {/* Category Filters */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button 
              onClick={() => setSelectedCategory('전체')}
              className={`px-5 py-2 rounded-full text-sm font-bold shadow-md transition-all ${
                selectedCategory === '전체' 
                  ? 'bg-gray-800 text-white' 
                  : 'bg-white text-gray-500 border border-rose-100 hover:bg-rose-50 hover:text-theme-main'
              }`}
            >
              전체
            </button>
            {categories.map((cat) => (
              <button 
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-5 py-2 rounded-full text-sm font-medium shadow-sm transition-all flex items-center gap-2 ${
                  selectedCategory === cat.name
                    ? 'bg-rose-100 text-theme-main border-2 border-rose-300'
                    : 'bg-white text-gray-500 border border-rose-100 hover:bg-rose-50 hover:text-theme-main'
                }`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* List Card */}
          <div className="bg-white rounded-3xl shadow-soft border border-white p-2 min-h-[400px]">
            <div className="px-6 py-4 flex justify-between items-center border-b border-rose-50/50">
              <h3 className="font-bold text-gray-700 flex items-center gap-2">
                <FaList className="text-rose-400" /> 상세 내역
              </h3>
              <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-md">최신순 정렬</span>
            </div>

            <div className="p-2 space-y-1">
              {filteredTransactions.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <p className="text-lg font-medium">지출 내역이 없습니다</p>
                  <p className="text-sm mt-2">새로운 지출을 기록해보세요!</p>
                </div>
              ) : (
                Object.entries(groupByDate()).map(([date, items]) => (
                  <div key={date}>
                    <div className="px-4 py-2 mt-2 mb-1">
                      <span className="text-xs font-bold text-theme-main bg-rose-50 px-3 py-1.5 rounded-full">
                        {date}
                      </span>
                    </div>
                    {items.filter(t => {
                      const matchCategory = selectedCategory === '전체' || t.category === selectedCategory;
                      const matchSearch = t.description?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                         t.category.toLowerCase().includes(searchTerm.toLowerCase());
                      return matchCategory && matchSearch;
                    }).map((transaction) => {
                      const categoryInfo = getCategoryIcon(transaction.category);
                      const colors = getColorClasses(categoryInfo.color);
                      const dateInfo = formatDate(transaction.transaction_date);
                      
                      return (
                        <div 
                          key={transaction.id}
                          className="group flex items-center p-4 hover:bg-rose-50/50 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-rose-100"
                        >
                          <div className={`w-12 h-12 rounded-2xl ${colors.bg} ${colors.text} flex items-center justify-center text-lg shadow-sm group-hover:scale-105 transition-transform`}>
                            {categoryInfo.icon}
                          </div>
                          <div className="ml-4 flex-1">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-gray-800 text-base">
                                {transaction.description || transaction.category}
                              </span>
                              <span className="font-bold text-gray-900">- {formatCurrency(transaction.amount)}</span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                              <div className="text-xs text-gray-400">{dateInfo.time} · {transaction.category}</div>
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                <button 
                                  onClick={() => handleDelete(transaction.id)}
                                  className="w-6 h-6 rounded-full bg-white text-gray-400 hover:text-rose-500 shadow-sm flex items-center justify-center"
                                >
                                  <FaPen className="text-[10px]" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Chart & Category */}
        <div className="col-span-4 space-y-6">
          {/* Chart Card */}
          <div className="bg-white rounded-3xl p-6 shadow-soft border border-white relative">
            <h3 className="font-bold text-gray-800 mb-2">카테고리별 분석</h3>
            <p className="text-xs text-gray-400 mb-4">어디에 가장 많이 썼을까요?</p>
            {transactions.length > 0 ? (
              <ReactECharts option={getChartOption()} style={{ height: '220px' }} />
            ) : (
              <div className="h-[220px] flex items-center justify-center text-gray-300">
                <p>데이터가 없습니다</p>
              </div>
            )}
          </div>

          {/* Category Management */}
          <div className="bg-white rounded-3xl shadow-soft border border-white overflow-hidden flex flex-col">
            <div className="p-6 pb-2 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">내 카테고리</h3>
              <button className="w-8 h-8 rounded-full bg-rose-50 text-rose-500 hover:bg-rose-100 flex items-center justify-center transition-colors">
                <FaPlus className="text-sm" />
              </button>
            </div>
            
            <div className="p-4 space-y-2 overflow-y-auto max-h-[300px]">
              {categories.map((cat) => {
                const stats = getCategoryStats();
                const total = getTotalExpense();
                const amount = stats[cat.name] || 0;
                const percentage = total > 0 ? Math.round((amount / total) * 100) : 0;
                const colors = getColorClasses(cat.color);
                
                return (
                  <div 
                    key={cat.name}
                    className="flex items-center justify-between p-3 rounded-2xl bg-gray-50 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-8 rounded-full ${colors.bg.replace('100', '400')}`}></div>
                      <span className="text-sm font-bold text-gray-600 group-hover:text-rose-600">{cat.name}</span>
                    </div>
                    <span className="text-xs font-medium text-gray-400 bg-white px-2 py-1 rounded-lg border border-gray-100">
                      {percentage}%
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="px-6 py-4 bg-rose-50/30 text-center">
              <a href="#" className="text-xs text-rose-400 font-bold hover:underline">카테고리 설정 더보기</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Transactions;
