import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useStore } from '../store';
import type { Address } from '../types';

export default function AddAddress() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');
  
  const { addresses, addAddress, updateAddress } = useStore();
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('');
  const [detail, setDetail] = useState('');
  const [isDefault, setIsDefault] = useState(false);

  useEffect(() => {
    if (editId) {
      const addr = addresses.find(a => a.id === editId);
      if (addr) {
        setName(addr.name);
        setPhone(addr.phone);
        setRegion(addr.region);
        setDetail(addr.detail);
        setIsDefault(addr.isDefault);
      }
    }
  }, [editId, addresses]);

  const handleSave = () => {
    if (!name || !phone || !region || !detail) return;
    
    const newAddr: Address = {
      id: editId || `addr-${Date.now()}`,
      name,
      phone,
      region,
      detail,
      isDefault,
    };
    
    if (editId) {
      updateAddress(newAddr);
    } else {
      addAddress(newAddr);
    }
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">
          {editId ? '编辑寄送地址' : '新增寄货地址'}
        </h1>
        <div className="w-6"></div>
      </div>

      <div className="flex-1 mt-2">
        <div className="bg-white px-4">
          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] text-gray-700">收货人</label>
            <input
              type="text"
              placeholder="请输入收货人姓名"
              className="flex-1 text-[15px] outline-none placeholder-gray-300"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] text-gray-700">联系电话</label>
            <input
              type="tel"
              placeholder="请输入手机号"
              className="flex-1 text-[15px] outline-none placeholder-gray-300"
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
          </div>
          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] text-gray-700">所在地区</label>
            <input
              type="text"
              placeholder="请选择所在地区"
              className="flex-1 text-[15px] outline-none placeholder-gray-300"
              value={region}
              onChange={e => setRegion(e.target.value)}
            />
          </div>
          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] text-gray-700">详细地址</label>
            <input
              type="text"
              placeholder="请输入详细地址,建议5~40字"
              className="flex-1 text-[15px] outline-none placeholder-gray-300"
              value={detail}
              onChange={e => setDetail(e.target.value)}
            />
          </div>
          <div className="py-4 flex items-center justify-between">
            <label className="text-[15px] text-gray-700">设为默认地址</label>
            <button 
              onClick={() => setIsDefault(!isDefault)}
              className={`w-12 h-6 rounded-full transition-colors relative ${isDefault ? 'bg-blue-600' : 'bg-gray-200'}`}
            >
              <div className={`absolute top-1 bottom-1 w-4 bg-white rounded-full transition-transform ${isDefault ? 'left-7' : 'left-1'}`}></div>
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-gray-100 pb-8">
        <button
          onClick={handleSave}
          disabled={!name || !phone || !region || !detail}
          className="w-full py-3.5 bg-blue-600 text-white rounded-full font-medium text-[15px] disabled:opacity-50 disabled:bg-blue-400"
        >
          提交
        </button>
      </div>
    </div>
  );
}
