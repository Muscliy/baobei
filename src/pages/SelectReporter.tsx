import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { useStore } from '../store';
import type { Reporter } from '../types';

export default function SelectReporter() {
  const navigate = useNavigate();
  const { reporters, addReporter, deleteReporter, setDefaultReporter } = useStore();
  
  const [isAdding, setIsAdding] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');

  const handleSave = () => {
    if (!newCompany || !newName || !newPhone) return;
    
    addReporter({
      id: `rep-${Date.now()}`,
      companyName: newCompany,
      name: newName,
      phone: newPhone,
      isDefault: reporters.length === 0,
    });
    
    setNewCompany('');
    setNewName('');
    setNewPhone('');
    setIsAdding(false);
  };

  const handleSelect = (reporter: Reporter) => {
    // Navigate back and pass the selected reporter ID via state or just use the default
    // For simplicity, we can just set it as default and go back
    setDefaultReporter(reporter.id);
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
          {isAdding ? '新增报备人信息' : '选择报备人'}
        </h1>
        <div className="w-6"></div>
      </div>

      {isAdding ? (
        <div className="p-4">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center">
              <div className="w-1 h-4 bg-blue-600 rounded mr-2"></div>
              <h2 className="font-medium text-gray-900">报备人信息<span className="text-red-500">*</span></h2>
            </div>
            <div className="px-4">
              <div className="py-4 flex items-center border-b border-gray-100">
                <label className="w-24 text-[15px] text-gray-700">报备公司名称</label>
                <input
                  type="text"
                  placeholder="填写公司完整名称"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={newCompany}
                  onChange={e => setNewCompany(e.target.value)}
                />
              </div>
              <div className="py-4 flex items-center border-b border-gray-100">
                <label className="w-24 text-[15px] text-gray-700">报备人姓名</label>
                <input
                  type="text"
                  placeholder="填写姓名"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                />
              </div>
              <div className="py-4 flex items-center">
                <label className="w-24 text-[15px] text-gray-700">报备人电话</label>
                <input
                  type="tel"
                  placeholder="填写电话"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={newPhone}
                  onChange={e => setNewPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="p-4 border-t border-gray-100">
              <button
                onClick={handleSave}
                disabled={!newCompany || !newName || !newPhone}
                className="w-full py-2.5 border border-blue-600 text-blue-600 rounded-full font-medium text-[15px] disabled:opacity-50 disabled:border-gray-300 disabled:text-gray-400"
              >
                保存报备人
              </button>
            </div>
          </div>
          <button
            onClick={() => setIsAdding(false)}
            className="w-full py-3.5 bg-gray-200 text-gray-700 rounded-full font-medium text-[15px]"
          >
            取消
          </button>
        </div>
      ) : (
        <div className="p-4 space-y-3 flex-1">
          {reporters.map(reporter => (
            <div 
              key={reporter.id} 
              onClick={() => handleSelect(reporter)}
              className="bg-white rounded-xl p-4 shadow-sm cursor-pointer active:scale-[0.98] transition-transform"
            >
              <div className="mb-3">
                <div className="font-medium text-gray-900 text-lg mb-1">{reporter.companyName}</div>
                <div className="text-gray-600 text-[15px]">
                  <span className="mr-4">{reporter.name}</span>
                  <span>{reporter.phone}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setDefaultReporter(reporter.id);
                  }}
                  className="flex items-center text-sm text-gray-600"
                >
                  {reporter.isDefault ? (
                    <CheckCircle2 className="w-4 h-4 text-blue-600 mr-1.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-400 mr-1.5" />
                  )}
                  默认
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteReporter(reporter.id);
                  }}
                  className="p-1 text-red-500 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-3.5 mt-6 bg-blue-600 text-white rounded-full font-medium text-[15px]"
          >
            新增报备人
          </button>
        </div>
      )}
    </div>
  );
}
