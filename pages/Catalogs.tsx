import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_APPLIANCES, MOCK_COUNTERTOPS } from '../constants';
import { ShoppingCart, Check, ArrowLeft, X, CheckCircle2, Search, Filter, ArrowUpDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ApplianceCatalog: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortOption, setSortOption] = useState('default');

  // Mapping English types to Arabic labels
  const typeLabels: Record<string, string> = {
    fridge: 'ثلاجات',
    oven: 'أفران',
    hood: 'شفاطات',
    microwave: 'ميكروويف',
    dishwasher: 'غسالات صحون'
  };

  // Filter and Sort Logic
  const filteredAppliances = useMemo(() => {
    let result = [...MOCK_APPLIANCES];

    // 1. Filter by Type
    if (filterType !== 'all') {
      result = result.filter(app => app.type === filterType);
    }

    // 2. Filter by Search Term (Name or Specs)
    if (searchTerm) {
      const lowerTerm = searchTerm.toLowerCase();
      result = result.filter(app => 
        app.name.toLowerCase().includes(lowerTerm) || 
        app.specs.toLowerCase().includes(lowerTerm)
      );
    }

    // 3. Sort
    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    }

    return result;
  }, [filterType, searchTerm, sortOption]);

  const handleAddToOrder = (appId: string, appName: string) => {
    const storageKey = 'kitchen_app_draft_appliances';
    let existing: string[] = [];
    
    try {
      const stored = localStorage.getItem(storageKey);
      existing = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(existing)) existing = [];
    } catch (e) {
      console.error("Error reading draft appliances", e);
      existing = [];
    }
    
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
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
           <h1 className="text-3xl font-bold text-gray-800">كتالوج الأجهزة</h1>
           <p className="text-gray-500 mt-1">تصفح أحدث الأجهزة الكهربائية المعتمدة لمطبخك</p>
        </div>
      </div>

      {/* Control Bar (Search, Filter, Sort) */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8 sticky top-20 z-20">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          
          {/* Search Input */}
          <div className="relative flex-grow max-w-lg">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input 
              type="text" 
              placeholder="ابحث عن جهاز (مثال: فرن إيطالي، ثلاجة...)" 
              className="w-full pr-10 pl-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition bg-gray-50 focus:bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 md:pb-0">
             {/* Type Filter */}
             <div className="relative min-w-[150px]">
                <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
                <select 
                  className="w-full pr-9 pl-4 py-2.5 border rounded-lg appearance-none bg-white focus:ring-2 focus:ring-primary-500 outline-none cursor-pointer text-sm font-medium text-gray-700"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option value="all">جميع الأقسام</option>
                  {Object.entries(typeLabels).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
             </div>

             {/* Sort Dropdown */}
             <div className="relative min-w-[170px]">
                <ArrowUpDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
                <select 
                  className="w-full pr-9 pl-4 py-2.5 border rounded-lg appearance-none bg-white focus:ring-2 focus:ring-primary-500 outline-none cursor-pointer text-sm font-medium text-gray-700"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="default">الترتيب الافتراضي</option>
                  <option value="price-asc">السعر: الأقل أولاً</option>
                  <option value="price-desc">السعر: الأعلى أولاً</option>
                  <option value="name-asc">الاسم: أ - ي</option>
                </select>
             </div>
          </div>
        </div>
      </div>

      {/* Grid Display */}
      {filteredAppliances.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed flex flex-col items-center">
          <Search className="h-12 w-12 text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg font-medium">لا توجد نتائج تطابق بحثك.</p>
          <button 
            onClick={() => {setSearchTerm(''); setFilterType('all');}}
            className="mt-4 text-primary-600 font-bold hover:underline"
          >
            إعادة تعيين الفلاتر
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAppliances.map(app => (
            <div key={app.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group flex flex-col border border-gray-100">
              <div className="h-52 overflow-hidden relative bg-gray-100">
                 <img src={app.image} alt={app.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                 <div className="absolute top-3 left-3">
                    <span className="text-xs font-bold bg-white/90 backdrop-blur text-gray-800 px-3 py-1 rounded-full shadow-sm border border-gray-100">
                      {typeLabels[app.type] || app.type}
                    </span>
                 </div>
              </div>
              <div className="p-4 flex-grow flex flex-col">
                <div className="mb-2">
                  <h3 className="font-bold text-gray-800 line-clamp-2 h-12 hover:text-primary-600 transition leading-snug">{app.name}</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4 flex-grow line-clamp-3 bg-gray-50 p-2 rounded">{app.specs}</p>
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                   <div className="flex flex-col">
                      <span className="text-xs text-gray-400">السعر التقريبي</span>
                      <span className="font-bold text-xl text-primary-600">{app.price.toLocaleString()} <span className="text-xs font-normal text-gray-500">ر.س</span></span>
                   </div>
                   <button 
                      onClick={() => handleAddToOrder(app.id, app.name)}
                      className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-brand-green transition shadow-md hover:shadow-lg transform active:scale-95 font-medium" 
                      title="أضف للطلب"
                   >
                      <span>إضافة</span>
                      <ShoppingCart size={16} />
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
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