import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Minus, Plus } from 'lucide-react';
import { useStore } from '../store';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects, updateProductQuantityInProject } = useStore();

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <p className="text-gray-500 mb-4">项目不存在</p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-blue-600 text-white rounded-full text-sm"
        >
          返回上一页
        </button>
      </div>
    );
  }

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity >= 1) {
      updateProductQuantityInProject(project.id, productId, newQuantity);
    }
  };

  const totalSelectedCount = project.products.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-4 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="mr-3 p-1 -ml-1 text-gray-600">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-medium text-gray-900">预选单详情</h1>
        </div>
        <div className="w-6"></div> {/* placeholder */}
      </div>

      {/* Project Info */}
      <div className="bg-white p-4 mb-3">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-bold text-gray-900">{project.name}</h2>
          <span className="text-sm text-blue-600 cursor-pointer">管理</span>
        </div>
        <p className="text-[15px] text-gray-700 mb-2">项目周期: {project.startDate} ~ {project.endDate}</p>
        <p className="text-[15px] text-gray-700">项目描述: {project.description || '--'}</p>
      </div>

      {/* Product List */}
      <div className="px-4 space-y-3">
        {project.products.length === 0 ? (
          <div className="py-12 text-center text-gray-500 text-sm">
            该项目暂无商品，快去添加吧
          </div>
        ) : (
          project.products.map(product => (
            <div key={product.id} className="bg-white rounded-xl p-3 shadow-sm flex gap-3">
              {/* Checkbox placeholder - as per UI */}
              <div className="flex flex-col justify-center">
                <div className="w-5 h-5 rounded-full border border-gray-300"></div>
              </div>
              
              <img
                src={product.image}
                alt={product.name}
                className="w-24 h-24 object-cover rounded bg-gray-100"
              />
              
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">{product.name}</h3>
                  <div className="flex gap-2 mb-1">
                    {product.canReport && (
                      <span className="text-[10px] text-green-600 border border-green-600 px-1 rounded">可报备</span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-red-600 font-bold text-sm">
                    认证查看价格
                  </span>
                  
                  {/* Quantity Editor */}
                  <div className="flex items-center border border-gray-200 rounded">
                    <button 
                      onClick={() => handleQuantityChange(product.id, product.quantity - 1)}
                      className="px-2 py-1 text-gray-500 active:bg-gray-100"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <div className="px-3 py-1 text-sm text-gray-900 border-x border-gray-200 min-w-[36px] text-center">
                      {product.quantity}
                    </div>
                    <button 
                      onClick={() => handleQuantityChange(product.id, product.quantity + 1)}
                      className="px-2 py-1 text-gray-500 active:bg-gray-100"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-gray-600">
             <div className="w-5 h-5 rounded-full border border-gray-300"></div>
             <span className="text-sm">全选</span>
          </div>
          <span className="text-sm text-gray-600 ml-2">已选{totalSelectedCount}件产品</span>
        </div>
        <button
          onClick={() => navigate(`/create-report?projectId=${project.id}`)}
          disabled={project.products.length === 0}
          className="px-8 py-2.5 bg-blue-600 text-white rounded-full font-medium disabled:opacity-50 disabled:bg-gray-300"
        >
          一键报备
        </button>
      </div>
    </div>
  );
}
