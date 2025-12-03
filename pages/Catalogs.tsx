import React, { useState, useEffect } from 'react';
import { MOCK_APPLIANCES, MOCK_COUNTERTOPS } from '../constants';
import { ShoppingCart, Check, ArrowLeft, X, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ApplianceCatalog: React.FC = () => {
  const navigate = useNavigate();

  const handleAddToOrder = (appId: string, appName: string) => {
    // Get existing draft
    const storageKey = 'kitchen_app_draft_appliances';
    const existing: string[] = JSON.parse(localStorage.getItem(storageKey) || '[]');
    
    if (!existing.includes(appId)) {
      existing.push(appId);
      localStorage.setItem(storageKey, JSON.stringify(existing));
    }

    if (window.confirm(`تم إضافة "${appName}" إلى طلبك.\n\nهل تريد الانتقال لصفحة تقديم الطلب الآن لإكمال العملية؟`)) {
      navigate('/order');
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">كتالوج الأجهزة</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_APPLIANCES.map(app => (
          <div key={app.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group flex flex-col">
            <div className="h-48 overflow-hidden relative">
               <img src={app.image} alt={app.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
            </div>
            <div className="p-4 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-gray-800 line-clamp-2 h-12">{app.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded whitespace-nowrap">{app.type}</span>
              </div>
              <p className="text-sm text-gray-500 mb-4 flex-grow line-clamp-3">{app.specs}</p>
              <div className="flex justify-between items-center mt-auto pt-3 border-t border-gray-100">
                 <span className="font-bold text-primary-600">{app.price} ر.س</span>
                 <button 
                    onClick={() => handleAddToOrder(app.id, app.name)}
                    className="flex items-center gap-2 px-3 py-2 bg-primary-600 text-white text-sm rounded-full hover:bg-primary-700 transition shadow-md hover:shadow-lg" 
                    title="أضف للطلب"
                 >
                    <span>إضافة للطلب</span>
                    <ShoppingCart size={16} />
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
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string>('');

  useEffect(() => {
    const saved = localStorage.getItem('kitchen_app_draft_countertop');
    if (saved) setSelectedId(saved);
  }, []);

  const handleToggleSelection = (cntId: string, cntName: string) => {
      if (selectedId === cntId) {
          // Deselect if already selected
          localStorage.removeItem('kitchen_app_draft_countertop');
          setSelectedId('');
      } else {
          // Select new
          localStorage.setItem('kitchen_app_draft_countertop', cntId);
          setSelectedId(cntId);
          
          // Use setTimeout to allow the UI to update visually before the alert appears
          setTimeout(() => {
            if (window.confirm(`تم اختيار "${cntName}".\n\nهل تريد الانتقال لصفحة تقديم الطلب لإكمال العملية؟`)) {
                navigate('/order');
            }
          }, 100);
      }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">كتالوج الأسطح</h1>
        {selectedId && (
            <button 
                onClick={() => navigate('/order')}
                className="bg-primary-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary-700 shadow-lg animate-pulse"
            >
                إكمال الطلب
                <ArrowLeft size={20} />
            </button>
        )}
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_COUNTERTOPS.map(cnt => {
            const isSelected = selectedId === cnt.id;
            
            return (
              <div 
                key={cnt.id} 
                className={`bg-white rounded-2xl overflow-hidden transition-all duration-300 relative group
                    ${isSelected 
                        ? 'shadow-2xl ring-4 ring-primary-500 transform scale-[1.02]' 
                        : 'shadow-md hover:shadow-xl hover:-translate-y-1'
                    }`}
              >
                {/* Selection Badge */}
                {isSelected && (
                    <div className="absolute top-4 right-4 z-20 bg-primary-500 text-white p-2 rounded-full shadow-lg">
                        <CheckCircle2 size={24} />
                    </div>
                )}

                <div className="h-64 overflow-hidden relative">
                   <img src={cnt.image} alt={cnt.name} className="w-full h-full object-cover" />
                   
                   {/* Hover / Active Overlay */}
                   <div className={`absolute inset-0 flex items-center justify-center transition backdrop-blur-[2px] 
                        ${isSelected ? 'bg-primary-900/10 opacity-100' : 'bg-black/40 opacity-0 group-hover:opacity-100'}`}
                   >
                      <button 
                        onClick={() => handleToggleSelection(cnt.id, cnt.name)}
                        className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 transition shadow-lg transform
                            ${isSelected 
                                ? 'bg-white text-red-600 hover:bg-red-50' 
                                : 'bg-white text-gray-900 hover:bg-gray-100 hover:scale-105'
                            }`}
                      >
                        {isSelected ? (
                            <>
                                <span>إلغاء الاختيار</span>
                                <X size={18} />
                            </>
                        ) : (
                            <>
                                <span>اختيار هذا السطح</span>
                                <Check size={18} />
                            </>
                        )}
                      </button>
                   </div>
                </div>

                <div className={`p-5 ${isSelected ? 'bg-primary-50' : ''}`}>
                  <h3 className="font-bold text-xl text-gray-800 mb-1">{cnt.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                    السماكة: {cnt.thickness}
                  </p>
                  <div className="flex justify-between items-center border-t border-gray-200/60 pt-4 mt-2">
                     <span className="text-gray-600 text-sm">سعر المتر التقريبي</span>
                     <span className="font-bold text-xl text-primary-600">{cnt.pricePerMeter} ر.س</span>
                  </div>
                </div>
              </div>
            );
        })}
      </div>
    </div>
  );
};