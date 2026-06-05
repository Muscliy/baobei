import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { useStore } from '../store';
import { MOCK_PRODUCTS, CATEGORIES } from '../mockData';
import ProjectSelectionModal from '../components/ProjectSelectionModal';
import type { Product } from '../types';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const navigate = useNavigate();
  
  const { projects } = useStore();

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === '全部' || p.category === activeCategory;
    const matchesSearch = p.name.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  const isSelected = (productId: string) => {
    // Just a visual cue if it's in ANY project, or maybe we don't need it.
    // Let's just check if it's in any project.
    return projects.some(proj => proj.products.some(item => item.id === productId));
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header & Search */}
      <div className="bg-white px-4 pt-6 pb-2 sticky top-0 z-10 shadow-sm">
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full bg-gray-100 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            placeholder="搜索商品名称/型号"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {/* Categories (Horizontal Scroll) */}
        <div className="flex overflow-x-auto hide-scrollbar space-x-4 pb-2">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Waterfall */}
      <div className="p-4">
        <div className="columns-2 gap-4 space-y-4">
          {filteredProducts.map(product => {
            const selected = isSelected(product.id);
            return (
              <div 
                key={product.id} 
                onClick={() => navigate(`/product/${product.id}`)}
                className="break-inside-avoid bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 relative cursor-pointer active:scale-[0.98] transition-transform"
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-auto object-cover aspect-[4/5]"
                />
                
                {/* Preselect Toggle Button */}
                {product.canReport && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProductForModal(product);
                    }}
                    className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-sm shadow-sm transition-colors ${
                      selected ? 'bg-blue-600' : 'bg-white/90'
                    }`}
                  >
                    <Plus className={`w-5 h-5 ${selected ? 'text-white' : 'text-gray-600'}`} />
                  </button>
                )}

                {!product.canReport && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/40 backdrop-blur-sm rounded-full text-[10px] text-white font-medium shadow-sm">
                    不可报备
                  </div>
                )}

                <div className="p-3">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {product.category}
                    </span>
                    <div className="flex flex-col items-end">
                      <span className="text-sm font-bold text-red-600 leading-none">
                        ¥{product.discountPrice}
                      </span>
                      <span className="text-[10px] text-gray-400 line-through mt-0.5">
                        ¥{product.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500">
            <Search className="w-12 h-12 mb-4 text-gray-300" />
            <p>未找到相关商品</p>
          </div>
        )}
      </div>

      {selectedProductForModal && (
        <ProjectSelectionModal
          isOpen={true}
          onClose={() => setSelectedProductForModal(null)}
          product={selectedProductForModal}
        />
      )}
    </div>
  );
}
