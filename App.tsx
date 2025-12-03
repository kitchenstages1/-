import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import LandingPage from './pages/LandingPage';
import OrderForm from './pages/OrderForm';
import CustomerDashboard from './pages/CustomerDashboard';
import VendorDashboard from './pages/VendorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { ApplianceCatalog, CountertopCatalog } from './pages/Catalogs';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans text-right" dir="rtl">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/order" element={<OrderForm />} />
            <Route path="/customer-login" element={<CustomerDashboard />} />
            <Route path="/vendor-login" element={<VendorDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/appliances" element={<ApplianceCatalog />} />
            <Route path="/countertops" element={<CountertopCatalog />} />
          </Routes>
        </main>
        
        <footer className="bg-gray-800 text-gray-400 py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="mb-2">مراحل المطبخ &copy; {new Date().getFullYear()}</p>
            <p className="text-sm">منصة تجريبية (MVP) - جميع الحقوق محفوظة</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;