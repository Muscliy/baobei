import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import Preselect from './pages/Preselect';
import CreateReport from './pages/CreateReport';
import CreateProject from './pages/CreateProject';
import SelectReporter from './pages/SelectReporter';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import ProductDetail from './pages/ProductDetail';
import ProjectDetail from './pages/ProjectDetail';
import AddressList from './pages/AddressList';
import AddAddress from './pages/AddAddress';
import InvoiceIndex from './pages/InvoiceIndex';
import InvoiceTitleList from './pages/InvoiceTitleList';
import AddInvoiceTitle from './pages/AddInvoiceTitle';
import EmailList from './pages/EmailList';
import ApplyInvoice from './pages/ApplyInvoice';
import { useStore } from './store';

// Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const user = useStore(state => state.user);
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

function App() {
  return (
    <BrowserRouter>
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl relative">
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Home />} />
            <Route path="preselect" element={<Preselect />} />
            <Route path="reports" element={<Reports />} />
            <Route path="profile" element={<Profile />} />
          </Route>
          
          <Route path="/create-report" element={<ProtectedRoute><CreateReport /></ProtectedRoute>} />
          <Route path="/select-reporter" element={<ProtectedRoute><SelectReporter /></ProtectedRoute>} />
          <Route path="/create-project" element={<ProtectedRoute><CreateProject /></ProtectedRoute>} />
          <Route path="/project/:id" element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
          
          <Route path="/addresses" element={<ProtectedRoute><AddressList /></ProtectedRoute>} />
          <Route path="/add-address" element={<ProtectedRoute><AddAddress /></ProtectedRoute>} />
          
          <Route path="/invoices" element={<ProtectedRoute><InvoiceIndex /></ProtectedRoute>} />
          <Route path="/invoice-titles" element={<ProtectedRoute><InvoiceTitleList /></ProtectedRoute>} />
          <Route path="/add-invoice-title" element={<ProtectedRoute><AddInvoiceTitle /></ProtectedRoute>} />
          <Route path="/emails" element={<ProtectedRoute><EmailList /></ProtectedRoute>} />
          <Route path="/apply-invoice" element={<ProtectedRoute><ApplyInvoice /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
