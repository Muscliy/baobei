import { create } from 'zustand';
import type { User, Product, Report, Project, ProjectProduct, Reporter, Address, InvoiceTitle, EmailAddress, Order } from './types';

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  
  projects: Project[];
  addProject: (project: Project) => void;
  addProductToProject: (projectId: string, product: Product) => void;
  updateProductQuantityInProject: (projectId: string, productId: string, quantity: number) => void;
  
  reporters: Reporter[];
  addReporter: (reporter: Reporter) => void;
  deleteReporter: (id: string) => void;
  setDefaultReporter: (id: string) => void;

  reports: Report[];
  addReport: (report: Report) => void;

  addresses: Address[];
  addAddress: (address: Address) => void;
  updateAddress: (address: Address) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  invoiceTitles: InvoiceTitle[];
  addInvoiceTitle: (title: InvoiceTitle) => void;
  deleteInvoiceTitle: (id: string) => void;
  setDefaultInvoiceTitle: (id: string) => void;

  emails: EmailAddress[];
  addEmail: (email: EmailAddress) => void;
  deleteEmail: (id: string) => void;
  setDefaultEmail: (id: string) => void;

  orders: Order[];
}

export const useStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  
  projects: [],
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  
  addProductToProject: (projectId, product) => set((state) => {
    return {
      projects: state.projects.map(p => {
        if (p.id === projectId) {
          const exists = p.products.some(item => item.id === product.id);
          if (!exists) {
            const projectProduct: ProjectProduct = { ...product, quantity: 1 };
            return { ...p, products: [...p.products, projectProduct] };
          }
        }
        return p;
      })
    };
  }),

  updateProductQuantityInProject: (projectId, productId, quantity) => set((state) => {
    return {
      projects: state.projects.map(p => {
        if (p.id === projectId) {
          return {
            ...p,
            products: p.products.map(prod => 
              prod.id === productId ? { ...prod, quantity } : prod
            )
          };
        }
        return p;
      })
    };
  }),

  reporters: [
    {
      id: 'rep-1',
      companyName: 'test',
      name: '胡',
      phone: '18768485528',
      isDefault: true,
    }
  ],
  addReporter: (reporter) => set((state) => {
    let newReporters = [...state.reporters];
    if (reporter.isDefault) {
      newReporters = newReporters.map(r => ({ ...r, isDefault: false }));
    } else if (newReporters.length === 0) {
      reporter.isDefault = true;
    }
    return { reporters: [reporter, ...newReporters] };
  }),
  deleteReporter: (id) => set((state) => ({
    reporters: state.reporters.filter(r => r.id !== id)
  })),
  setDefaultReporter: (id) => set((state) => ({
    reporters: state.reporters.map(r => ({
      ...r,
      isDefault: r.id === id
    }))
  })),
  
  reports: [],
  addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),

  addresses: [
    {
      id: 'addr-1',
      name: '胡先生',
      phone: '18768485528',
      region: '浙江省杭州市临平区',
      detail: '君临天下',
      isDefault: true,
    }
  ],
  addAddress: (address) => set((state) => {
    let newAddresses = [...state.addresses];
    if (address.isDefault) {
      newAddresses = newAddresses.map(a => ({ ...a, isDefault: false }));
    } else if (newAddresses.length === 0) {
      address.isDefault = true;
    }
    return { addresses: [address, ...newAddresses] };
  }),
  updateAddress: (address) => set((state) => {
    let newAddresses = state.addresses.map(a => a.id === address.id ? address : a);
    if (address.isDefault) {
      newAddresses = newAddresses.map(a => a.id === address.id ? a : { ...a, isDefault: false });
    }
    return { addresses: newAddresses };
  }),
  deleteAddress: (id) => set((state) => ({
    addresses: state.addresses.filter(a => a.id !== id)
  })),
  setDefaultAddress: (id) => set((state) => ({
    addresses: state.addresses.map(a => ({
      ...a,
      isDefault: a.id === id
    }))
  })),

  invoiceTitles: [],
  addInvoiceTitle: (title) => set((state) => {
    let newTitles = [...state.invoiceTitles];
    if (title.isDefault) {
      newTitles = newTitles.map(t => ({ ...t, isDefault: false }));
    } else if (newTitles.length === 0) {
      title.isDefault = true;
    }
    return { invoiceTitles: [title, ...newTitles] };
  }),
  deleteInvoiceTitle: (id) => set((state) => ({
    invoiceTitles: state.invoiceTitles.filter(t => t.id !== id)
  })),
  setDefaultInvoiceTitle: (id) => set((state) => ({
    invoiceTitles: state.invoiceTitles.map(t => ({
      ...t,
      isDefault: t.id === id
    }))
  })),

  emails: [],
  addEmail: (email) => set((state) => {
    let newEmails = [...state.emails];
    if (email.isDefault) {
      newEmails = newEmails.map(e => ({ ...e, isDefault: false }));
    } else if (newEmails.length === 0) {
      email.isDefault = true;
    }
    return { emails: [email, ...newEmails] };
  }),
  deleteEmail: (id) => set((state) => ({
    emails: state.emails.filter(e => e.id !== id)
  })),
  setDefaultEmail: (id) => set((state) => ({
    emails: state.emails.map(e => ({
      ...e,
      isDefault: e.id === id
    }))
  })),

  orders: [
    { id: 'o-1', orderNo: 'ORD20260226001', amount: 1500, date: '2026-02-26', invoiced: false },
    { id: 'o-2', orderNo: 'ORD20260226002', amount: 3200, date: '2026-02-25', invoiced: false },
  ],
}));
