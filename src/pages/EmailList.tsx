import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle2, Circle, Trash2 } from 'lucide-react';
import { useStore } from '../store';

export default function EmailList() {
  const navigate = useNavigate();
  const { emails, addEmail, deleteEmail, setDefaultEmail } = useStore();
  
  const [isAdding, setIsAdding] = useState(false);
  const [newEmail, setNewEmail] = useState('');

  const handleSave = () => {
    if (!newEmail) return;
    
    addEmail({
      id: `email-${Date.now()}`,
      email: newEmail,
      isDefault: emails.length === 0,
    });
    
    setNewEmail('');
    setIsAdding(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">
          {isAdding ? '新增电子邮箱' : '电子邮箱管理'}
        </h1>
        <div className="w-6"></div>
      </div>

      {isAdding ? (
        <div className="p-4">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
            <div className="px-4">
              <div className="py-4 flex items-center">
                <label className="w-24 text-[15px] text-gray-700">电子邮箱</label>
                <input
                  type="email"
                  placeholder="请输入电子邮箱地址"
                  className="flex-1 text-[15px] outline-none placeholder-gray-300"
                  value={newEmail}
                  onChange={e => setNewEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="p-4 border-t border-gray-100">
              <button
                onClick={handleSave}
                disabled={!newEmail || !newEmail.includes('@')}
                className="w-full py-2.5 border border-blue-600 text-blue-600 rounded-full font-medium text-[15px] disabled:opacity-50 disabled:border-gray-300 disabled:text-gray-400"
              >
                保存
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
          {emails.length === 0 ? (
            <div className="py-20 text-center text-gray-500 text-sm">
              暂无电子邮箱
            </div>
          ) : (
            emails.map(email => (
              <div key={email.id} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="mb-3">
                  <div className="font-medium text-gray-900 text-[17px]">{email.email}</div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <button 
                    onClick={() => setDefaultEmail(email.id)}
                    className="flex items-center text-sm text-gray-600"
                  >
                    {email.isDefault ? (
                      <CheckCircle2 className="w-4 h-4 text-blue-600 mr-1.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-400 mr-1.5" />
                    )}
                    {email.isDefault ? '默认邮箱' : '设为默认'}
                  </button>
                  <button 
                    onClick={() => deleteEmail(email.id)}
                    className="flex items-center text-sm text-gray-500 hover:text-red-500"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    删除
                  </button>
                </div>
              </div>
            ))
          )}

          <button
            onClick={() => setIsAdding(true)}
            className="w-full py-3.5 mt-6 bg-blue-600 text-white rounded-full font-medium text-[15px]"
          >
            新增电子邮箱
          </button>
        </div>
      )}
    </div>
  );
}
