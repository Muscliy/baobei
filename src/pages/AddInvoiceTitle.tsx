import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useStore } from '../store';
import type { InvoiceTitle } from '../types';

export default function AddInvoiceTitle() {
  const navigate = useNavigate();
  const { addInvoiceTitle } = useStore();
  
  const [type, setType] = useState<'normal' | 'special'>('normal');
  const [entityType, setEntityType] = useState<'personal' | 'enterprise'>('personal');
  
  const [title, setTitle] = useState('');
  const [taxNo, setTaxNo] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [bank, setBank] = useState('');
  const [accountNo, setAccountNo] = useState('');

  const handleSave = () => {
    if (!title) return;
    if (entityType === 'enterprise' && !taxNo) return;
    
    const newTitle: InvoiceTitle = {
      id: `inv-t-${Date.now()}`,
      type,
      entityType,
      title,
      taxNo: entityType === 'enterprise' ? taxNo : undefined,
      address,
      phone,
      bank,
      accountNo,
      isDefault: false,
    };
    
    addInvoiceTitle(newTitle);
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">新增发票抬头</h1>
        <div className="w-6"></div>
      </div>

      <div className="flex-1 mt-2">
        <div className="bg-white px-4">
          
          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] text-gray-700">发票类型:</label>
            <div className="flex gap-3 flex-1">
              <button 
                onClick={() => setType('normal')}
                className={`flex-1 py-1.5 text-sm rounded border ${type === 'normal' ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-gray-200 text-gray-600 bg-gray-50'}`}
              >
                增值税普通发票
              </button>
              <button 
                onClick={() => {
                  setType('special');
                  setEntityType('enterprise'); // Special invoice must be enterprise
                }}
                className={`flex-1 py-1.5 text-sm rounded border ${type === 'special' ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-gray-200 text-gray-600 bg-gray-50'}`}
              >
                增值税专用发票
              </button>
            </div>
          </div>

          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] text-gray-700">抬头类型:</label>
            <div className="flex gap-3 flex-1">
              <button 
                onClick={() => type !== 'special' && setEntityType('personal')}
                disabled={type === 'special'}
                className={`flex-1 py-1.5 text-sm rounded border ${entityType === 'personal' ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-gray-200 text-gray-600 bg-gray-50'} ${type === 'special' ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                个人
              </button>
              <button 
                onClick={() => setEntityType('enterprise')}
                className={`flex-1 py-1.5 text-sm rounded border ${entityType === 'enterprise' ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-gray-200 text-gray-600 bg-gray-50'}`}
              >
                企业
              </button>
            </div>
          </div>

          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] text-gray-700">发票抬头:</label>
            <input
              type="text"
              placeholder={entityType === 'personal' ? "请输入真实姓名" : "请输入发票抬头"}
              className="flex-1 text-[15px] outline-none placeholder-gray-300"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          {entityType === 'enterprise' && (
            <div className="py-4 flex items-center border-b border-gray-100">
              <label className="w-32 text-[15px] text-gray-700">社会统一信用代码:</label>
              <input
                type="text"
                placeholder="请输入社会统一信用代码"
                className="flex-1 text-[15px] outline-none placeholder-gray-300"
                value={taxNo}
                onChange={e => setTaxNo(e.target.value)}
              />
            </div>
          )}

          {type === 'special' && (
            <>
              <div className="py-4 flex items-center border-b border-gray-100">
                <label className="w-24 text-[15px] text-gray-700">注册地址:</label>
                <input
                  type="text"
                  placeholder="请输入注册地址"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>
              <div className="py-4 flex items-center border-b border-gray-100">
                <label className="w-28 text-[15px] text-gray-700">注册固定电话:</label>
                <input
                  type="tel"
                  placeholder="请输入注册固定电话"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                />
              </div>
              <div className="py-4 flex items-center border-b border-gray-100">
                <label className="w-24 text-[15px] text-gray-700">开户银行:</label>
                <input
                  type="text"
                  placeholder="请输入开户银行名称"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={bank}
                  onChange={e => setBank(e.target.value)}
                />
              </div>
              <div className="py-4 flex items-center border-b border-gray-100">
                <label className="w-24 text-[15px] text-gray-700">银行账号:</label>
                <input
                  type="text"
                  placeholder="请输入开户银行账号"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={accountNo}
                  onChange={e => setAccountNo(e.target.value)}
                />
              </div>
            </>
          )}

        </div>
      </div>

      <div className="p-4 bg-white border-t border-gray-100 pb-8">
        <button
          onClick={handleSave}
          disabled={!title || (entityType === 'enterprise' && !taxNo)}
          className="w-full py-3.5 bg-gray-400 text-white rounded-full font-medium text-[15px] disabled:opacity-50"
          style={{ backgroundColor: (!title || (entityType === 'enterprise' && !taxNo)) ? '#9ca3af' : '#2563eb' }}
        >
          提交
        </button>
      </div>
    </div>
  );
}
