import { X } from 'lucide-react';
import { useStore } from '../store';
import type { Product } from '../types';
import { useNavigate } from 'react-router-dom';

interface ProjectSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

export default function ProjectSelectionModal({ isOpen, onClose, product }: ProjectSelectionModalProps) {
  const { projects, addProductToProject } = useStore();
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm">
      <div 
        className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col"
        style={{ maxHeight: '70vh' }}
      >
        <div className="px-4 py-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white">
          <h2 className="text-lg font-medium text-gray-900">选择预选单项目</h2>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 flex-1">
          {projects.length === 0 ? (
            <div className="py-10 text-center text-gray-500 text-sm">
              <p className="mb-4">暂无预选单项目</p>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.map(project => {
                const isAdded = project.products.some(p => p.id === product.id);
                return (
                  <button
                    key={project.id}
                    onClick={() => {
                      if (!isAdded) {
                        addProductToProject(project.id, product);
                      }
                      onClose();
                    }}
                    disabled={isAdded}
                    className={`w-full text-left p-4 rounded-xl border ${
                      isAdded ? 'bg-gray-50 border-gray-200 opacity-60' : 'bg-white border-gray-200 hover:border-blue-500 hover:bg-blue-50'
                    } transition-colors flex justify-between items-center`}
                  >
                    <div>
                      <div className="font-medium text-gray-900 mb-1">{project.name}</div>
                      <div className="text-xs text-gray-500">{project.startDate} ~ {project.endDate}</div>
                    </div>
                    {isAdded ? (
                      <span className="text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded">已添加</span>
                    ) : (
                      <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded">选择</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 bg-white">
          <button
            onClick={() => {
              onClose();
              navigate('/create-project');
            }}
            className="w-full py-3 bg-blue-600 text-white rounded-full font-medium text-[15px]"
          >
            新建项目
          </button>
        </div>
      </div>
    </div>
  );
}
