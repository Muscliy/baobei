import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Circle, Trash2, Edit } from 'lucide-react';
import { useStore } from '../store';

export default function AddressList() {
  const navigate = useNavigate();
  const { addresses, deleteAddress, setDefaultAddress } = useStore();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">寄送地址</h1>
        <div className="w-6"></div>
      </div>

      {/* List */}
      <div className="p-4 space-y-3 flex-1 overflow-y-auto pb-24">
        {addresses.length === 0 ? (
          <div className="py-20 text-center text-gray-500 text-sm">
            暂无寄送地址
          </div>
        ) : (
          addresses.map(addr => (
            <div key={addr.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-baseline gap-2">
                  <span className="font-medium text-gray-900 text-[17px]">{addr.name}</span>
                  <span className="text-gray-500 text-[15px]">{addr.phone}</span>
                </div>
              </div>
              <div className="text-gray-700 text-[15px] mb-4 leading-snug">
                {addr.region}{addr.detail}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <button 
                  onClick={() => setDefaultAddress(addr.id)}
                  className="flex items-center text-sm text-gray-600"
                >
                  {addr.isDefault ? (
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mr-1.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-400 mr-1.5" />
                  )}
                  {addr.isDefault ? '默认地址' : '设为默认'}
                </button>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => navigate(`/add-address?id=${addr.id}`)}
                    className="flex items-center text-sm text-gray-500 hover:text-blue-600"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    编辑
                  </button>
                  <button 
                    onClick={() => deleteAddress(addr.id)}
                    className="flex items-center text-sm text-gray-500 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    删除
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-20">
        <button
          onClick={() => navigate('/add-address')}
          className="w-full py-3.5 bg-blue-600 text-white rounded-full font-medium text-[15px]"
        >
          新增寄送地址
        </button>
      </div>
    </div>
  );
}
