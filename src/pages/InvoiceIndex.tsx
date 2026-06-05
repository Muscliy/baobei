import { useNavigate } from 'react-router-dom';
import { ChevronLeft, FileText, FileBadge, MapPin, Mail } from 'lucide-react';
import { useStore } from '../store';

export default function InvoiceIndex() {
  const navigate = useNavigate();
  const { orders } = useStore();
  
  // Calculate total invoiceable amount
  const availableAmount = orders
    .filter(o => !o.invoiced)
    .reduce((sum, o) => sum + o.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">发票</h1>
        <div className="w-6"></div>
      </div>

      <div className="p-4 space-y-4">
        {/* Amount Card */}
        <div className="bg-white rounded-xl p-8 shadow-sm flex flex-col items-center">
          <div className="text-red-600 mb-2">
            <span className="text-lg">¥</span>
            <span className="text-4xl font-bold">{availableAmount.toFixed(2)}</span>
          </div>
          <div className="text-gray-900 font-medium mb-2">可开票金额</div>
          <div className="text-gray-400 text-xs mb-6">可开票金额 = 总计消费可开票金额 - 历史已开票金额</div>
          
          <button 
            onClick={() => navigate('/apply-invoice')}
            className="w-48 py-3 bg-blue-600 text-white rounded-full font-medium shadow-sm hover:bg-blue-700 transition-colors"
          >
            申请发票
          </button>
        </div>

        {/* Menu List */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <button 
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50"
            onClick={() => navigate('/invoice-records')}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                <FileText className="w-4 h-4 text-orange-500" />
              </div>
              <span className="text-[15px] font-medium text-gray-800">开票记录</span>
            </div>
            <span className="text-gray-300">›</span>
          </button>
          
          <button 
            onClick={() => navigate('/invoice-titles')}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <FileBadge className="w-4 h-4 text-purple-500" />
              </div>
              <span className="text-[15px] font-medium text-gray-800">发票抬头</span>
            </div>
            <span className="text-gray-300">›</span>
          </button>
          
          <button 
            onClick={() => navigate('/addresses')}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                <MapPin className="w-4 h-4 text-pink-500" />
              </div>
              <span className="text-[15px] font-medium text-gray-800">寄送地址</span>
            </div>
            <span className="text-gray-300">›</span>
          </button>
          
          <button 
            onClick={() => navigate('/emails')}
            className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Mail className="w-4 h-4 text-blue-500" />
              </div>
              <span className="text-[15px] font-medium text-gray-800">电子邮箱</span>
            </div>
            <span className="text-gray-300">›</span>
          </button>
        </div>
      </div>
    </div>
  );
}
