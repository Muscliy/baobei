export interface User {
  id: string;
  phone: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  discountPrice: number;
  image: string;
  description: string;
  rating: number;
  canReport: boolean;
  pics: string[];
}

export type ProjectStatus = 'not_started' | 'in_progress' | 'ended';

export type ReportStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'awaiting_dispatch' | 'dispatched';

export interface Reporter {
  id: string;
  companyName: string;
  name: string;
  phone: string;
  isDefault: boolean;
}

export interface ProjectProduct extends Product {
  quantity: number;
}

export interface Project {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  description: string;
  status: ProjectStatus;
  products: ProjectProduct[];
}

export interface Report {
  id: string;
  userId: string;
  
  // Reporter info
  reporterCompany: string;
  reporterName: string;
  reporterPhone: string;
  
  // Purchaser info
  purchaserCompany: string;
  purchaserName: string;
  purchaserPhone: string;
  platform: string;
  expectedOrderTime?: string;
  deliveryArea?: string;
  purchaseOrderNo?: string;
  
  validityDays: 30 | 60 | 90;
  
  // Products
  projectId?: string;
  products: ProjectProduct[];
  remark?: string;
  
  status: ReportStatus;
  createdAt: string;
  expiresAt: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  region: string;
  detail: string;
  isDefault: boolean;
}

export interface InvoiceTitle {
  id: string;
  type: 'special' | 'normal'; // 增值税专用发票, 增值税普通发票
  entityType: 'enterprise' | 'personal'; // 企业, 个人
  title: string;
  taxNo?: string;
  address?: string;
  phone?: string;
  bank?: string;
  accountNo?: string;
  isDefault: boolean;
}

export interface EmailAddress {
  id: string;
  email: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  reportId?: string;
  orderNo: string;
  amount: number;
  date: string;
  invoiced: boolean;
}
