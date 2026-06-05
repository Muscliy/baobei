import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, ChevronLeft } from 'lucide-react';
import { useStore } from '../store';
import type { ProjectStatus } from '../types';

const TABS: { label: string; value: ProjectStatus | 'all' }[] = [
  { label: '全部', value: 'all' },
  { label: '未开始', value: 'not_started' },
  { label: '进行中', value: 'in_progress' },
  { label: '已结束', value: 'ended' },
];

const STATUS_MAP = {
  not_started: { label: '未开始', color: 'text-gray-500', border: 'border-gray-500' },
  in_progress: { label: '进行中', color: 'text-blue-500', border: 'border-blue-500' },
  ended: { label: '已结束', color: 'text-red-500', border: 'border-red-500' },
};

export default function Preselect() {
  const navigate = useNavigate();
  const { projects } = useStore();
  const [activeTab, setActiveTab] = useState<ProjectStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = projects.filter(p => {
    const matchesTab = activeTab === 'all' || p.status === activeTab;
    const matchesSearch = p.name.includes(searchQuery);
    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-3 p-1 -ml-1 text-gray-600">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-medium text-gray-900">我的预选单</h1>
        </div>
        <div className="w-6"></div> {/* placeholder for center alignment */}
      </div>

      {/* Search Bar */}
      <div className="bg-white px-4 py-2">
        <div className="flex gap-2 items-center">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="w-full bg-gray-100 rounded-full py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="请输入预选单名称"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="text-sm text-gray-600 px-2 font-medium">搜索</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white px-2 border-b border-gray-100 flex justify-around">
        {TABS.map(tab => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`py-3 px-4 text-sm font-medium relative ${
              activeTab === tab.value ? 'text-blue-600' : 'text-gray-600'
            }`}
          >
            {tab.label}
            {activeTab === tab.value && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-t-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* Project List */}
      <div className="p-4 space-y-3">
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center text-gray-500 text-sm">
            暂无预选单项目
          </div>
        ) : (
          filteredProjects.map(project => (
            <div 
              key={project.id} 
              onClick={() => navigate(`/project/${project.id}`)}
              className="bg-white rounded-xl p-4 shadow-sm relative overflow-hidden cursor-pointer"
            >
              {/* Status Stamp */}
              <div className={`absolute top-4 right-4 rotate-12 opacity-80 border-2 rounded-md px-2 py-1 text-xs font-bold ${STATUS_MAP[project.status].color} ${STATUS_MAP[project.status].border}`}>
                {STATUS_MAP[project.status].label}
              </div>

              <h3 className="font-bold text-gray-900 text-lg mb-2 pr-16">{project.name}</h3>
              <p className="text-sm text-gray-500 mb-1">项目周期: {project.startDate} ~ {project.endDate}</p>
              <p className="text-sm text-gray-500 mb-4">项目备注: {project.description || '--'}</p>
              
              <div className="flex justify-end gap-3 pt-3 border-t border-gray-100">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    // Share logic
                  }}
                  className="px-6 py-1.5 rounded-full bg-blue-600 text-white text-sm font-medium"
                >
                  分享
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/create-report?projectId=${project.id}`);
                  }}
                  className="px-6 py-1.5 rounded-full bg-blue-600 text-white text-sm font-medium"
                >
                  一键报备
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => navigate('/create-project')}
        className="fixed bottom-20 right-6 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-700 active:scale-95 transition-transform z-20"
      >
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
