import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Star, ShoppingBag } from 'lucide-react';
import { useStore } from '../store';
import { MOCK_PRODUCTS } from '../mockData';
import ProjectSelectionModal from '../components/ProjectSelectionModal';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects } = useStore();
  const [showModal, setShowModal] = useState(false);

  const product = MOCK_PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <p className="text-gray-500 mb-4">商品不存在或已下架</p>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-2 bg-blue-600 text-white rounded-full text-sm"
        >
          返回上一页
        </button>
      </div>
    );
  }

  const isSelected = projects.some(proj => proj.products.some(item => item.id === product.id));
  const totalItemsInProjects = projects.reduce((sum, proj) => sum + proj.products.length, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header (Transparent with back button) */}
      <div className="fixed top-0 left-0 right-0 z-20 flex items-center p-4">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 bg-black/30 backdrop-blur-sm rounded-full text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image */}
      <div className="w-full aspect-square bg-gray-200">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      {/* Info Section */}
      <div className="bg-white p-4 mb-3 shadow-sm">
        <div className="flex justify-between items-start mb-2">
          <div>
            <div className="flex items-end gap-2 mb-1">
              <span className="text-2xl font-bold text-red-600">¥{product.discountPrice}</span>
              <span className="text-sm text-gray-400 line-through pb-1">¥{product.price}</span>
            </div>
            {product.canReport ? (
              <span className="inline-block px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">
                可报备
              </span>
            ) : (
              <span className="inline-block px-2 py-0.5 bg-gray-100 text-gray-500 text-xs font-medium rounded">
                不可报备
              </span>
            )}
          </div>
          
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < product.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
              />
            ))}
          </div>
        </div>
        
        <h1 className="text-lg font-medium text-gray-900 leading-snug mb-2">
          {product.name}
        </h1>
        
        <p className="text-sm text-gray-500 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Detail Images */}
      <div className="bg-white pt-4 shadow-sm">
        <div className="px-4 pb-3 flex items-center justify-center">
          <div className="h-px bg-gray-200 w-12"></div>
          <span className="mx-4 text-sm text-gray-500">图文详情</span>
          <div className="h-px bg-gray-200 w-12"></div>
        </div>
        <div className="w-full flex flex-col">
          {product.pics.map((pic, index) => (
            <img key={index} src={pic} alt={`商品详情 ${index + 1}`} className="w-full block" />
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-center px-4 z-20">
        <button
          onClick={() => navigate('/preselect')}
          className="flex flex-col items-center justify-center mr-6 text-gray-600 relative"
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="text-[10px] mt-0.5">预选单</span>
          {totalItemsInProjects > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
              {totalItemsInProjects}
            </span>
          )}
        </button>
        
        <div className="flex-1 flex gap-3">
          <button
            onClick={() => product.canReport && setShowModal(true)}
            disabled={!product.canReport}
            className={`flex-1 py-2.5 rounded-full font-medium text-sm transition-colors ${
              !product.canReport 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : isSelected 
                  ? 'bg-gray-100 text-gray-800 border border-gray-300' 
                  : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {!product.canReport ? '不支持报备' : isSelected ? '已在部分预选单 - 继续添加' : '加入预选单'}
          </button>
        </div>
      </div>

      <ProjectSelectionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        product={product}
      />
    </div>
  );
}
