import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { Order, OrderStatus } from '../types';
import { MOCK_APPLIANCES, MOCK_COUNTERTOPS } from '../constants';
import { Search, FileText, Package, LayoutDashboard, DollarSign, ShoppingBag, Layers } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const CustomerDashboard: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const { orders, offers, vendors } = useStore();
  const location = useLocation();

  // Auto-login if directed from OrderForm
  useEffect(() => {
    if (location.state?.phone) {
      setPhone(location.state.phone);
      setLoggedIn(true);
    }
  }, [location]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length > 8) setLoggedIn(true);
  };

  const myOrders = orders.filter(o => o.phone === phone);

  if (!loggedIn) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-primary-500">
          <h2 className="text-2xl font-bold mb-6 text-center text-primary-700">دخول العميل</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رقم الجوال</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                placeholder="05xxxxxxxx"
                required
              />
            </div>
            <button type="submit" className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 font-bold">دخول</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">لوحة العميل</h1>
        <button onClick={() => setLoggedIn(false)} className="text-red-500 text-sm hover:underline">تسجيل خروج</button>
      </div>

      {myOrders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-dashed">
          <Package className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <p className="text-gray-500">لا توجد طلبات مسجلة لهذا الرقم.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {myOrders.map(order => {
             const orderOffers = offers.filter(off => off.orderId === order.id);
             const selectedCountertop = MOCK_COUNTERTOPS.find(c => c.id === order.selectedCountertop);
             
             return (
              <div key={order.id} className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
                
                {/* Order Header */}
                <div className="bg-gray-50 px-6 py-4 border-b flex flex-wrap justify-between items-center">
                  <div>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">رقم الطلب</span>
                    <p className="font-bold text-lg text-primary-700">#{order.id}</p>
                  </div>
                  <div>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
                      order.status === OrderStatus.READY ? 'bg-green-100 text-green-800' :
                      order.status === OrderStatus.PRICING ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Details Grid */}
                  <div className="grid md:grid-cols-4 gap-6 mb-8 bg-gray-50/50 p-4 rounded-xl">
                    <div>
                      <h4 className="text-xs text-gray-500 mb-1 uppercase">المواد</h4>
                      <p className="font-medium text-gray-800">{order.material}</p>
                    </div>
                    <div>
                      <h4 className="text-xs text-gray-500 mb-1 uppercase">الموقع</h4>
                      <p className="font-medium text-gray-800">{order.city} - {order.district}</p>
                    </div>
                    <div>
                      <h4 className="text-xs text-gray-500 mb-1 uppercase">القياس</h4>
                      <p className="font-medium text-gray-800">{order.measurementType}</p>
                    </div>
                     <div>
                      <h4 className="text-xs text-gray-500 mb-1 uppercase">التاريخ</h4>
                      <p className="font-medium text-gray-800">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  {/* Selected Items */}
                  {(order.selectedAppliances.length > 0 || selectedCountertop) && (
                     <div className="mb-8 border-b pb-6">
                        <h3 className="font-bold text-lg mb-4 flex items-center">
                            <ShoppingBag className="ml-2 w-5 h-5 text-brand-brown" />
                            اختياراتي الإضافية
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Appliances */}
                            {order.selectedAppliances.length > 0 && (
                                <div>
                                    <h4 className="text-sm text-gray-500 mb-3 font-bold">الأجهزة:</h4>
                                    <div className="flex flex-wrap gap-3">
                                        {order.selectedAppliances.map(appId => {
                                            const app = MOCK_APPLIANCES.find(a => a.id === appId);
                                            return app ? (
                                                <div key={appId} className="flex items-center bg-gray-50 rounded-lg p-2 border">
                                                    <img src={app.image} className="w-8 h-8 rounded object-cover ml-2" alt={app.name} />
                                                    <span className="text-sm font-medium">{app.name}</span>
                                                </div>
                                            ) : null;
                                        })}
                                    </div>
                                </div>
                            )}
                            {/* Countertop */}
                            {selectedCountertop && (
                                <div>
                                    <h4 className="text-sm text-gray-500 mb-3 font-bold">السطح:</h4>
                                    <div className="flex items-center bg-gray-50 rounded-lg p-2 border w-fit">
                                        <img src={selectedCountertop.image} className="w-10 h-10 rounded object-cover ml-2" alt={selectedCountertop.name} />
                                        <div>
                                            <span className="text-sm font-bold block">{selectedCountertop.name}</span>
                                            <span className="text-xs text-gray-500">{selectedCountertop.type}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                     </div>
                  )}

                  {/* Files & Designs */}
                  <div className="mb-8">
                    <h3 className="font-bold text-lg mb-4 flex items-center">
                      <FileText className="ml-2 w-5 h-5 text-brand-blue" />
                      الملفات والتصاميم
                    </h3>
                    <div className="flex gap-4">
                      {order.files.map((file, idx) => (
                        <a key={idx} href={file} target="_blank" rel="noreferrer" className="block p-4 border rounded-lg hover:bg-gray-50 text-center min-w-[100px] transition">
                           <span className="text-xs text-gray-400 block mb-2">ملف العميل</span>
                           <img src={file} alt="User File" className="w-10 h-10 mx-auto rounded object-cover opacity-70" />
                        </a>
                      ))}
                      {order.adminDesignUrl ? (
                        <a href={order.adminDesignUrl} target="_blank" rel="noreferrer" className="block p-4 border-2 border-primary-100 bg-primary-50 rounded-lg hover:bg-primary-100 text-center min-w-[120px] transition transform hover:scale-105">
                           <span className="text-xs text-primary-600 font-bold block mb-2">التصميم المقترح</span>
                           <LayoutDashboard className="w-10 h-10 mx-auto text-primary-600" />
                        </a>
                      ) : (
                          <div className="p-4 border border-dashed rounded-lg text-center min-w-[150px] flex flex-col items-center justify-center text-gray-400 bg-gray-50">
                             <LayoutDashboard className="w-8 h-8 mb-2 opacity-50" />
                             <span className="text-xs">بانتظار التصميم</span>
                          </div>
                      )}
                    </div>
                  </div>

                  {/* Offers Section */}
                  <div className="border-t pt-6">
                     <h3 className="font-bold text-lg mb-4 flex items-center">
                      <DollarSign className="ml-2 w-5 h-5 text-green-600" />
                      عروض الأسعار المستلمة
                    </h3>
                    
                    {orderOffers.length === 0 ? (
                      <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl text-center text-sm">
                        جاري انتظار عروض الأسعار من المعارض المعتمدة... سيصلك إشعار قريبًا.
                      </div>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        {orderOffers.map((offer, index) => {
                          const vendor = vendors.find(v => v.id === offer.vendorId);
                          const displayName = vendor ? `عرض رقم (${vendor.crNumber.slice(-4)})` : `عرض رقم ${index + 1}`;

                          return (
                            <div key={offer.id} className="border rounded-xl p-5 hover:shadow-lg transition bg-white relative overflow-hidden group border-brand-green/20">
                               <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-green"></div>
                               <h4 className="font-bold text-lg text-gray-800 mb-2">{displayName}</h4>
                               <div className="text-3xl font-bold text-brand-green mb-4">{offer.finalPrice.toLocaleString()} ر.س</div>
                               
                               <ul className="text-sm space-y-2 text-gray-600 mb-4 bg-gray-50 p-3 rounded">
                                 <li className="flex justify-between"><span>المدة:</span> <b>{offer.durationDays} يوم</b></li>
                                 <li className="flex justify-between"><span>الضمان:</span> <b>{offer.warrantyYears} سنوات</b></li>
                                 <li className="flex justify-between"><span>الدفع:</span> <b>{offer.paymentTerms}</b></li>
                               </ul>
                               
                               <button className="w-full py-2 rounded-lg bg-brand-green text-white hover:bg-brand-green/90 font-medium shadow-md transition">
                                 قبول العرض
                               </button>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>

                </div>
              </div>
             );
          })}
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;