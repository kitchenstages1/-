import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChefHat, ShoppingCart, User, Building, ShieldCheck, Home } from 'lucide-react';

const Navigation: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? "text-brand-green font-bold" : "text-gray-600 hover:text-brand-green";

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b-4 border-brand-green">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          {/* Logo Simulation */}
          <div className="relative flex flex-col items-center">
             <div className="border-2 border-brand-green rounded-lg p-1">
                <Home className="h-6 w-6 text-brand-green" strokeWidth={2.5} />
             </div>
             <div className="flex gap-1 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-green"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-blue"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-brown"></div>
             </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-brand-green tracking-tight">مراحل المطبخ</h1>
          </div>
        </Link>

        <div className="hidden md:flex space-x-6 space-x-reverse">
          <Link to="/" className={isActive('/')}>الرئيسية</Link>
          <Link to="/order" className={isActive('/order')}>اطلب مطبخك</Link>
          <Link to="/appliances" className={isActive('/appliances')}>الأجهزة</Link>
          <Link to="/countertops" className={isActive('/countertops')}>الأسطح</Link>
        </div>

        <div className="flex items-center space-x-3 space-x-reverse text-sm">
          <Link to="/customer-login" className="flex flex-col items-center p-1 text-gray-500 hover:text-brand-green transition">
             <User size={20} />
             <span className="text-[10px] font-bold mt-0.5">العميل</span>
          </Link>
          <Link to="/vendor-login" className="flex flex-col items-center p-1 text-gray-500 hover:text-brand-brown transition">
             <Building size={20} />
             <span className="text-[10px] font-bold mt-0.5">المعارض</span>
          </Link>
           <Link to="/admin" className="flex flex-col items-center p-1 text-gray-500 hover:text-red-600 transition">
             <ShieldCheck size={20} />
             <span className="text-[10px] font-bold mt-0.5">الإدارة</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;