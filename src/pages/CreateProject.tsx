import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useStore } from '../store';
import type { Project } from '../types';

export default function CreateProject() {
  const navigate = useNavigate();
  const { addProject } = useStore();
  
  const [name, setName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!name || !startDate || !endDate) return;
    
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name,
      startDate,
      endDate,
      description,
      status: 'not_started', // We default to not_started, can be derived in real app
      products: [],
    };
    
    addProject(newProject);
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-600">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-medium text-gray-900">创建预选单</h1>
        <div className="w-6"></div> {/* placeholder */}
      </div>

      {/* Form Content */}
      <div className="flex-1 bg-white mt-2">
        <div className="px-4">
          
          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] font-medium text-gray-800">
              <span className="text-red-500 mr-1">*</span>项目名称:
            </label>
            <input
              type="text"
              placeholder="请输入项目名称"
              className="flex-1 text-[15px] outline-none placeholder-gray-300"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] font-medium text-gray-800">
              <span className="text-red-500 mr-1">*</span>开始时间:
            </label>
            <input
              type="date"
              className="flex-1 text-[15px] outline-none text-gray-700 bg-transparent"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
            />
          </div>

          <div className="py-4 flex items-center border-b border-gray-100">
            <label className="w-24 text-[15px] font-medium text-gray-800">
              <span className="text-red-500 mr-1">*</span>结束时间:
            </label>
            <input
              type="date"
              className="flex-1 text-[15px] outline-none text-gray-700 bg-transparent"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
            />
          </div>

          <div className="py-4">
            <label className="block text-[15px] font-medium text-gray-800 mb-3">
              项目描述:
            </label>
            <div className="relative">
              <textarea
                className="w-full h-32 border border-gray-200 rounded-lg p-3 text-[15px] outline-none focus:border-blue-500 resize-none placeholder-gray-300 bg-gray-50/50"
                placeholder="请输入项目描述"
                maxLength={100}
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
              <span className="absolute bottom-3 right-3 text-xs text-gray-400">
                {description.length}/100
              </span>
            </div>
          </div>
          
        </div>
      </div>

      {/* Bottom Button */}
      <div className="p-4 bg-white pb-8">
        <button
          onClick={handleSubmit}
          disabled={!name || !startDate || !endDate}
          className="w-full py-3.5 bg-blue-600 text-white rounded-full font-medium text-[15px] disabled:opacity-50 disabled:bg-blue-400"
        >
          确定
        </button>
      </div>
    </div>
  );
}
