import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { useStore } from '../store';

export default function InvoiceTitleList() {
  const navigate = useNavigate();
  const { invoiceTitles, deleteInvoiceTitle, setDefaultInvoiceTitle } = useStore();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">发票抬头管理</h1>
        <div className="w-6"></div>
      </div>

      {/* List */}
      <div className="p-4 space-y-3 flex-1 overflow-y-auto pb-24">
        {invoiceTitles.length === 0 ? (
          <div className="py-20 text-center text-gray-500 text-sm">
            暂无发票抬头
          </div>
        ) : (
          invoiceTitles.map(title => (
            <div key={title.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                  title.type === 'special' ? 'border-red-500 text-red-500 bg-red-50' : 'border-blue-500 text-blue-500 bg-blue-50'
                }`}>
                  {title.type === 'special' ? '专票' : '普票'}
                </span>
                <span className="font-medium text-gray-900 text-[17px]">{title.title}</span>
              </div>
              
              <div className="text-gray-500 text-sm mb-4 space-y-1">
                {title.entityType === 'enterprise' && title.taxNo && (
                  <div>税号: {title.taxNo}</div>
                )}
                <div className="text-xs bg-gray-100 px-2 py-0.5 rounded inline-block">
                  {title.entityType === 'enterprise' ? '企业' : '个人'}
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <button 
                  onClick={() => setDefaultInvoiceTitle(title.id)}
                  className="flex items-center text-sm text-gray-600"
                >
                  {title.isDefault ? (
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mr-1.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-400 mr-1.5" />
                  )}
                  {title.isDefault ? '默认抬头' : '设为默认'}
                </button>
                <button 
                  onClick={() => deleteInvoiceTitle(title.id)}
                  className="flex items-center text-sm text-gray-500 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  删除
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-20">
        <button
          onClick={() => navigate('/add-invoice-title')}
          className="w-full py-3.5 bg-blue-600 text-white rounded-full font-medium text-[15px]"
        >
          新增发票抬头
        </button>
      </div>
    </div>
  );
}
