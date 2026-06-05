import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, CheckCircle2, Circle } from 'lucide-react';
import { useStore } from '../store';

export default function ApplyInvoice() {
  const navigate = useNavigate();
  const { orders } = useStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  
  const availableOrders = orders.filter(o => !o.invoiced);
  
  const filteredOrders = availableOrders.filter(o => 
    o.orderNo.includes(searchQuery)
  );

  const isAllSelected = filteredOrders.length > 0 && selectedOrderIds.length === filteredOrders.length;
  
  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(filteredOrders.map(o => o.id));
    }
  };

  const toggleSelectOrder = (id: string) => {
    if (selectedOrderIds.includes(id)) {
      setSelectedOrderIds(selectedOrderIds.filter(orderId => orderId !== id));
    } else {
      setSelectedOrderIds([...selectedOrderIds, id]);
    }
  };

  const totalSelectedAmount = availableOrders
    .filter(o => selectedOrderIds.includes(o.id))
    .reduce((sum, o) => sum + o.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">申请开票</h1>
        <div className="w-6"></div>
      </div>

      {/* Steps Indicator */}
      <div className="bg-white py-4 flex justify-center items-center">
        <div className="flex items-center">
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center mb-1">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-xs text-blue-600 font-medium">选择开票数据</span>
          </div>
          <div className="w-16 h-px bg-gray-200 mx-2 -mt-4"></div>
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center mb-1">
              <div className="w-2 h-2 rounded-full bg-gray-300"></div>
            </div>
            <span className="text-xs text-gray-500">确认开票信息</span>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white px-4 py-2 border-t border-gray-50">
        <div className="flex gap-2 items-center">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="w-full bg-gray-100 rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="订单号/采购单号/店铺名称"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="text-sm text-gray-600 px-2 font-medium">搜索</button>
        </div>
      </div>

      {/* Order List */}
      <div className="p-4 space-y-3 flex-1 overflow-y-auto pb-24">
        {filteredOrders.length === 0 ? (
          <div className="py-20 text-center text-gray-500 text-sm">
            暂无相关订单
          </div>
        ) : (
          filteredOrders.map(order => {
            const isSelected = selectedOrderIds.includes(order.id);
            return (
              <div 
                key={order.id} 
                onClick={() => toggleSelectOrder(order.id)}
                className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3 cursor-pointer"
              >
                <div className="flex-shrink-0">
                  {isSelected ? (
                    <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-900 font-medium">订单号: {order.orderNo}</span>
                    <span className="text-sm text-red-600 font-bold">¥{order.amount.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    下单时间: {order.date}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex items-center z-20 h-14">
        <div 
          className="flex items-center gap-2 px-4 cursor-pointer"
          onClick={toggleSelectAll}
        >
          {isAllSelected ? (
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
          ) : (
            <Circle className="w-5 h-5 text-gray-400" />
          )}
          <span className="text-sm text-gray-600">全选</span>
        </div>
        
        <div className="flex-1 flex items-center justify-end pr-4 text-sm">
          <span className="text-gray-600 mr-2">已选{selectedOrderIds.length}个订单</span>
          <span className="text-gray-900">合计:</span>
          <span className="text-red-600 font-bold ml-1">¥{totalSelectedAmount.toFixed(2)}</span>
        </div>
        
        <button
          onClick={() => {
            if (selectedOrderIds.length > 0) {
              // Navigate to confirm invoice info step
              // navigate('/confirm-invoice', { state: { selectedOrderIds } })
            }
          }}
          disabled={selectedOrderIds.length === 0}
          className="h-full px-8 bg-blue-600 text-white font-medium text-[15px] disabled:bg-blue-400 transition-colors"
        >
          下一步
        </button>
      </div>
    </div>
  );
}
