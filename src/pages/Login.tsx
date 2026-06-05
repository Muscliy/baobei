import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';

export default function Login() {
  const [phone, setPhone] = useState('13800138000');
  const [code, setCode] = useState('123456');
  const navigate = useNavigate();
  const setUser = useStore(state => state.setUser);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && code) {
      setUser({
        id: 'u-1',
        phone,
        name: '张三 (测试账号)',
      });
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-12 flex flex-col justify-center">
      <div className="mb-10 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">供应商采购报备系统</h1>
        <p className="text-gray-500 text-sm">请输入手机号进行验证登录</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">手机号码</label>
          <input
            type="tel"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="请输入手机号"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">验证码</label>
          <div className="flex gap-3">
            <input
              type="text"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              placeholder="请输入验证码"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button
              type="button"
              className="px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg text-sm whitespace-nowrap"
            >
              获取验证码
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-medium rounded-lg px-4 py-3.5 mt-8 hover:bg-blue-700 active:bg-blue-800 transition-colors"
        >
          登录 / 注册
        </button>
      </form>
    </div>
  );
}
