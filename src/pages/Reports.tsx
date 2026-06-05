import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useStore } from '../store';
import type { ReportStatus } from '../types';

const TABS: { label: string; value: ReportStatus | 'all' }[] = [
  { label: '全部', value: 'all' },
  { label: '未提交', value: 'draft' },
  { label: '待审核', value: 'pending' },
  { label: '报备成功', value: 'approved' },
  { label: '待派单', value: 'awaiting_dispatch' },
  { label: '已派单', value: 'dispatched' },
  { label: '报备失败', value: 'rejected' },
];

const STATUS_MAP = {
  draft: { label: '未提交', color: 'text-orange-500', border: 'border-orange-500', bg: 'bg-orange-50' },
  pending: { label: '待审核', color: 'text-blue-500', border: 'border-blue-500', bg: 'bg-blue-50' },
  approved: { label: '报备成功', color: 'text-emerald-600', border: 'border-emerald-500', bg: 'bg-emerald-50' },
  rejected: { label: '报备失败', color: 'text-red-500', border: 'border-red-500', bg: 'bg-red-50' },
  awaiting_dispatch: { label: '待派单', color: 'text-violet-500', border: 'border-violet-500', bg: 'bg-violet-50' },
  dispatched: { label: '已派单', color: 'text-sky-600', border: 'border-sky-500', bg: 'bg-sky-50' },
};

export default function Reports() {
  const navigate = useNavigate();
  const { reports } = useStore();
  const [activeTab, setActiveTab] = useState<ReportStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredReports = reports.filter(r => {
    const matchesTab = activeTab === 'all' || r.status === activeTab;
    const matchesSearch = r.id.includes(searchQuery) || r.purchaserCompany.includes(searchQuery);
    return matchesTab && matchesSearch;
  });

  const calculateRemainingDays = (expiresAt: string) => {
    const diff = new Date(expiresAt).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

  const formatDate = (dateString: string) => {
    const d = new Date(dateString);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-center relative">
        <h1 className="text-lg font-medium text-gray-900">我的报备</h1>
      </div>

      {/* Search Bar */}
      <div className="bg-white px-4 py-2">
        <div className="flex gap-2 items-center">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="w-full bg-gray-100 rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="搜索报备单"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="text-sm text-gray-900 font-medium px-2">搜索</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 flex overflow-x-auto hide-scrollbar">
        {TABS.map(tab => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`py-3 px-4 text-sm font-medium whitespace-nowrap relative ${
              activeTab === tab.value ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            {tab.label}
            {activeTab === tab.value && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-t-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* Report List */}
      <div className="p-4 space-y-3">
        {filteredReports.length === 0 ? (
          <div className="py-20 text-center text-gray-500 text-sm">
            暂无相关报备单
          </div>
        ) : (
          filteredReports.map(report => {
            const statusInfo = STATUS_MAP[report.status];
            const remainingDays = calculateRemainingDays(report.expiresAt);
            
            return (
              <div key={report.id} className="bg-white rounded-xl p-4 shadow-sm relative overflow-hidden">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">【{report.id.slice(-4)}】</h3>
                  <span className={`text-[10px] px-2 py-0.5 rounded border ${statusInfo.color} ${statusInfo.border} ${statusInfo.bg}`}>
                    {statusInfo.label}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="text-[15px] text-gray-700">报备单号: {report.id.replace('r-', '10000456')}</p>
                  <p className="text-[15px] text-gray-700">报备专区: {report.purchaserCompany || '未知'}</p>
                  <p className="text-[15px] text-gray-700">采购人: {report.purchaserName}</p>
                  <p className="text-[15px] text-gray-700">
                    报备时间: {formatDate(report.createdAt)} 
                    {report.status !== 'draft' && <span className="text-gray-500 ml-1">(剩余有效期{remainingDays}天)</span>}
                  </p>
                </div>
                
                <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                  <button className="px-6 py-1.5 rounded-full bg-blue-600 text-white text-sm font-medium">
                    分享
                  </button>
                  <button className="px-6 py-1.5 rounded-full border border-blue-600 text-blue-600 text-sm font-medium">
                    编辑
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-20 left-0 right-0 px-4 z-20">
        <button 
          onClick={() => navigate('/create-report')}
          className="w-full py-3.5 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 active:scale-[0.98] transition-transform font-medium text-[15px]"
        >
          新建报备单
        </button>
      </div>
    </div>
  );
}
