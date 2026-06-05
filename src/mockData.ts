import type { Product } from './types';
import skuImage from './assets/sku.png';
import detail0 from './assets/detail-0.png';
import detail1 from './assets/detail-1.png';
import detail2 from './assets/detail-2.png';

export const CATEGORIES = ['全部', '四件套', '枕头', '三件套', '被芯', '窗帘', '蚕丝被', '冬被', '毛毯', '方巾'];

export const MOCK_PRODUCTS: Product[] = [];

const categories = CATEGORIES.slice(1);
for (let i = 1; i <= 20; i++) {
  const price = Math.floor(Math.random() * 500) + 200;
  MOCK_PRODUCTS.push({
    id: `p-${i}`,
    name: `高端定制${categories[i % categories.length]}系列 ${i}`,
    category: categories[i % categories.length],
    price: price,
    discountPrice: Math.floor(price * 0.8),
    image: skuImage,
    description: '此款产品采用优质面料，亲肤透气，带给您如云朵般的睡眠体验。经典设计，彰显生活品质，适合各种家居风格。',
    rating: 5,
    canReport: i % 4 !== 0, // 每4个有1个不可报备
    pics: [detail0, detail1, detail2],
  });
}
