import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { User, LogOut, Users, MapPin, FileText } from 'lucide-react';

export default function Profile() {
  const { user, setUser } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-blue-600 px-6 pt-12 pb-20 rounded-b-[40px] shadow-sm relative">
        <h1 className="text-xl font-medium text-white mb-6">个人中心</h1>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm border border-white/30">
            <User className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">{user?.name || '未登录'}</h2>
            <p className="text-blue-100 text-sm mt-1">{user?.phone || '---'}</p>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-10 relative z-10">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-4">
          <button 
            onClick={() => navigate('/select-reporter')}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-500" />
              <span className="text-[15px] font-medium text-gray-800">我的报备人</span>
            </div>
            <span className="text-gray-300">›</span>
          </button>
          <button 
            onClick={() => navigate('/addresses')}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-green-500" />
              <span className="text-[15px] font-medium text-gray-800">地址管理</span>
            </div>
            <span className="text-gray-300">›</span>
          </button>
          <button 
            onClick={() => navigate('/invoices')}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-orange-500" />
              <span className="text-[15px] font-medium text-gray-800">我的发票</span>
            </div>
            <span className="text-gray-300">›</span>
          </button>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full bg-white text-red-600 font-medium py-3.5 rounded-xl shadow-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          退出登录
        </button>
      </div>
    </div>
  );
}
