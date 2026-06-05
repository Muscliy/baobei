import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ArrowRightLeft } from 'lucide-react';
import { useStore } from '../store';
import type { Report } from '../types';

const PLATFORM_OPTIONS = [
  '得力',
  '欧菲斯',
  '晨光',
  '京东',
  '怡亚通',
  '震坤行',
  '网易',
  '史泰博',
  '鑫方盛',
  '天猫',
  '西域',
  '齐心',
  '领先未来',
  '福分通',
  '宏伟',
  '伊键采',
] as const;

export default function CreateReport() {
  const { user, projects, reporters, addReport } = useStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialProjectId = searchParams.get('projectId');
  
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 State
  const defaultReporter = reporters.find(r => r.isDefault) || reporters[0];
  
  const [purchaserCompany, setPurchaserCompany] = useState('');
  const [purchaserName, setPurchaserName] = useState('');
  const [purchaserPhone, setPurchaserPhone] = useState('');
  const [platform, setPlatform] = useState('');
  const [expectedOrderTime, setExpectedOrderTime] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [purchaseOrderNo, setPurchaseOrderNo] = useState('');
  const [validityDays, setValidityDays] = useState<30 | 60 | 90>(30);

  // Step 2 State
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initialProjectId || '');
  const [remark, setRemark] = useState('');

  const selectedProject = projects.find(p => p.id === selectedProjectId);
  const products = selectedProject?.products || [];

  const handleNextStep = () => {
    if (!defaultReporter || !purchaserCompany || !platform) return;
    setStep(2);
  };

  const handleSubmit = (status: 'draft' | 'pending') => {
    if (!defaultReporter || !purchaserCompany || !platform) return;

    const now = new Date();
    const expiresAt = new Date(now.getTime() + validityDays * 24 * 60 * 60 * 1000);

    const newReport: Report = {
      id: `r-${Date.now()}`,
      userId: user?.id || 'u-unknown',
      
      reporterCompany: defaultReporter.companyName,
      reporterName: defaultReporter.name,
      reporterPhone: defaultReporter.phone,
      
      purchaserCompany,
      purchaserName,
      purchaserPhone,
      platform,
      expectedOrderTime,
      deliveryArea,
      purchaseOrderNo,
      
      validityDays,
      
      projectId: selectedProjectId,
      products: [...products],
      remark,
      
      status,
      createdAt: now.toISOString(),
      expiresAt: expiresAt.toISOString(),
    };

    addReport(newReport);
    navigate('/reports');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button 
          onClick={() => step === 2 ? setStep(1) : navigate(-1)} 
          className="p-1 -ml-1 text-gray-600"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">新建报备单</h1>
        <div className="w-6"></div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {step === 1 ? (
          <div className="p-4 space-y-4">
            {/* Reporter Info */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-1 h-4 bg-blue-600 rounded mr-2"></div>
                  <h2 className="font-medium text-gray-900">报备人信息<span className="text-red-500">*</span></h2>
                </div>
                <button 
                  onClick={() => navigate('/select-reporter')}
                  className="text-sm text-blue-600 flex items-center"
                >
                  <ArrowRightLeft className="w-3 h-3 mr-1" />
                  切换报备人
                </button>
              </div>
              <div className="px-4">
                {defaultReporter ? (
                  <>
                    <div className="py-4 flex items-center border-b border-gray-100">
                      <label className="w-24 text-[15px] text-gray-700">报备公司名称</label>
                      <div className="flex-1 text-[15px] text-gray-900">{defaultReporter.companyName}</div>
                    </div>
                    <div className="py-4 flex items-center border-b border-gray-100">
                      <label className="w-24 text-[15px] text-gray-700">报备人姓名</label>
                      <div className="flex-1 text-[15px] text-gray-900">{defaultReporter.name}</div>
                    </div>
                    <div className="py-4 flex items-center">
                      <label className="w-24 text-[15px] text-gray-700">报备人电话</label>
                      <div className="flex-1 text-[15px] text-gray-900">{defaultReporter.phone}</div>
                    </div>
                  </>
                ) : (
                  <div className="py-8 text-center text-gray-500 text-sm">
                    暂无报备人信息，请先添加
                  </div>
                )}
              </div>
            </div>

            {/* Purchaser Info */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center">
                <div className="w-1 h-4 bg-blue-600 rounded mr-2"></div>
                <h2 className="font-medium text-gray-900">采购人信息</h2>
              </div>
              <div className="px-4">
                <div className="py-4 flex items-center border-b border-gray-100">
                  <label className="w-28 text-[15px] text-gray-700">采购单位名称<span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    className="flex-1 text-[15px] outline-none placeholder-gray-300"
                    placeholder="填写公司完整名称"
                    value={purchaserCompany}
                    onChange={(e) => setPurchaserCompany(e.target.value)}
                  />
                </div>
                <div className="py-4 flex items-center border-b border-gray-100">
                  <label className="w-28 text-[15px] text-gray-700">采购人姓名</label>
                  <input
                    type="text"
                    className="flex-1 text-[15px] outline-none placeholder-gray-300"
                    placeholder="填写姓名"
                    value={purchaserName}
                    onChange={(e) => setPurchaserName(e.target.value)}
                  />
                </div>
                <div className="py-4 flex items-center border-b border-gray-100">
                  <label className="w-28 text-[15px] text-gray-700">采购人电话</label>
                  <input
                    type="tel"
                    className="flex-1 text-[15px] outline-none placeholder-gray-300"
                    placeholder="填写电话"
                    value={purchaserPhone}
                    onChange={(e) => setPurchaserPhone(e.target.value)}
                  />
                </div>
                <div className="py-4 flex items-center border-b border-gray-100">
                  <label className="w-28 text-[15px] text-gray-700">采购平台<span className="text-red-500">*</span></label>
                  <select
                    className="flex-1 text-[15px] outline-none bg-transparent text-gray-900"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                  >
                    <option value="" disabled>请选择采购平台</option>
                    {PLATFORM_OPTIONS.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
                <div className="py-4 flex items-center border-b border-gray-100">
                  <label className="w-28 text-[15px] text-gray-700">预计下单时间</label>
                  <input
                    type="date"
                    className="flex-1 text-[15px] outline-none text-gray-700 bg-transparent"
                    value={expectedOrderTime}
                    onChange={(e) => setExpectedOrderTime(e.target.value)}
                  />
                </div>
                <div className="py-4 flex items-center border-b border-gray-100">
                  <label className="w-28 text-[15px] text-gray-700">收货区域</label>
                  <input
                    type="text"
                    className="flex-1 text-[15px] outline-none placeholder-gray-300"
                    placeholder="请选择收货区域"
                    value={deliveryArea}
                    onChange={(e) => setDeliveryArea(e.target.value)}
                  />
                </div>
                <div className="py-4 flex items-center">
                  <label className="w-28 text-[15px] text-gray-700">采购订单号</label>
                  <input
                    type="text"
                    className="flex-1 text-[15px] outline-none placeholder-gray-300"
                    placeholder="填写采购订单号（若没有可不填）"
                    value={purchaseOrderNo}
                    onChange={(e) => setPurchaseOrderNo(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Validity */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center">
                <div className="w-1 h-4 bg-blue-600 rounded mr-2"></div>
                <h2 className="font-medium text-gray-900">报备单时效期<span className="text-red-500">*</span></h2>
              </div>
              <div className="px-4 py-4 flex items-center">
                <label className="w-28 text-[15px] text-gray-700">选择时效期</label>
                <select
                  className="flex-1 text-[15px] outline-none bg-transparent text-gray-900"
                  value={validityDays}
                  onChange={(e) => setValidityDays(Number(e.target.value) as 30 | 60 | 90)}
                >
                  <option value={30}>30天</option>
                  <option value={60}>60天</option>
                  <option value={90}>90天</option>
                </select>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {/* Products Info */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center">
                <div className="w-1 h-4 bg-blue-600 rounded mr-2"></div>
                <h2 className="font-medium text-gray-900">采购商品信息<span className="text-red-500">*</span></h2>
              </div>
              <div className="px-4 py-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[15px] text-gray-700">预选单导入商品</span>
                  <button
                    onClick={() => navigate('/preselect')}
                    className="text-sm text-blue-600 flex items-center"
                  >
                    <ArrowRightLeft className="w-3 h-3 mr-1" />
                    切换预选单
                  </button>
                </div>
                
                <select
                  className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg text-center font-medium text-[15px] mb-4 outline-none appearance-none"
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                >
                  <option value="" disabled>选择预选单</option>
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-700">已采购商品: {products.length}</span>
                  <button className="text-gray-500">管理</button>
                </div>
              </div>
            </div>

            {/* Remark */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center">
                <div className="w-1 h-4 bg-blue-600 rounded mr-2"></div>
                <h2 className="font-medium text-gray-900">备注信息</h2>
              </div>
              <div className="p-4">
                <textarea
                  className="w-full h-24 border border-gray-200 rounded-lg p-3 text-[15px] outline-none focus:border-blue-500 resize-none placeholder-gray-300"
                  placeholder="填写备注"
                  value={remark}
                  onChange={e => setRemark(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 z-20 flex gap-3">
        {step === 1 ? (
          <>
            <button
              onClick={() => handleSubmit('draft')}
              className="flex-1 py-3.5 border border-blue-600 text-blue-600 rounded-full font-medium text-[15px]"
            >
              暂存
            </button>
            <button
              onClick={handleNextStep}
              disabled={!defaultReporter || !purchaserCompany || !platform}
              className="flex-1 py-3.5 bg-blue-600 text-white rounded-full font-medium text-[15px] disabled:opacity-50"
            >
              下一步 采购商品信息
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3.5 border border-blue-600 text-blue-600 rounded-full font-medium text-[15px]"
            >
              上一步
            </button>
            <button
              onClick={() => handleSubmit('draft')}
              className="flex-1 py-3.5 border border-blue-600 text-blue-600 rounded-full font-medium text-[15px]"
            >
              暂存
            </button>
            <button
              onClick={() => handleSubmit('pending')}
              disabled={!selectedProjectId}
              className="flex-[1.5] py-3.5 bg-blue-600 text-white rounded-full font-medium text-[15px] disabled:opacity-50"
            >
              提交报备
            </button>
          </>
        )}
      </div>
    </div>
  );
}
