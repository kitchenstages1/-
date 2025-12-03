import React from 'react';
import { MOCK_APPLIANCES, MOCK_COUNTERTOPS } from '../constants';
import { ShoppingCart, Check } from 'lucide-react';

export const ApplianceCatalog: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">كتالوج الأجهزة</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_APPLIANCES.map(app => (
          <div key={app.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
            <div className="h-48 overflow-hidden">
               <img src={app.image} alt={app.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-800">{app.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{app.type}</span>
              </div>
              <p className="text-sm text-gray-500 mb-4">{app.specs}</p>
              <div className="flex justify-between items-center">
                 <span className="font-bold text-primary-600">{app.price} ر.س</span>
                 <button className="p-2 bg-primary-600 text-white rounded-full hover:bg-primary-700" title="أضف للطلب">
                    <ShoppingCart size={18} />
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CountertopCatalog: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">كتالوج الأسطح</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_COUNTERTOPS.map(cnt => (
          <div key={cnt.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
            <div className="h-64 overflow-hidden relative">
               <img src={cnt.image} alt={cnt.name} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold">اختيار هذا السطح</button>
               </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-xl text-gray-800 mb-1">{cnt.name}</h3>
              <p className="text-gray-500 text-sm mb-3">السماكة: {cnt.thickness}</p>
              <div className="flex justify-between items-center border-t pt-3">
                 <span className="text-gray-600">سعر المتر التقريبي</span>
                 <span className="font-bold text-lg text-primary-600">{cnt.pricePerMeter} ر.س</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};