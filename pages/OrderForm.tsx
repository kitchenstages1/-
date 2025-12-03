import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { MeasurementType, MaterialType, OrderStatus } from '../types';
import { MOCK_APPLIANCES, MOCK_COUNTERTOPS } from '../constants';
import { useNavigate } from 'react-router-dom';
import { Upload, Calendar, Send, CheckCircle, Plus, Trash2 } from 'lucide-react';

const OrderForm: React.FC = () => {
  const { addOrder } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    city: '',
    district: '',
    kitchenDetails: '',
    measurementType: MeasurementType.SELF,
    measurementDate: '',
    material: MaterialType.WOOD,
    notes: '',
  });

  const [selectedAppliances, setSelectedAppliances] = useState<string[]>([]);
  const [selectedCountertop, setSelectedCountertop] = useState<string>('');

  // Load drafts from Catalog selection
  useEffect(() => {
    // Load Appliances safely
    try {
      const storedApps = localStorage.getItem('kitchen_app_draft_appliances');
      const draftAppliances = storedApps ? JSON.parse(storedApps) : [];
      if (Array.isArray(draftAppliances) && draftAppliances.length > 0) {
        setSelectedAppliances(prev => Array.from(new Set([...prev, ...draftAppliances])));
      }
    } catch (e) {
      console.error("Failed to load draft appliances", e);
    }

    // Load Countertop
    const draftCountertop = localStorage.getItem('kitchen_app_draft_countertop');
    if (draftCountertop) {
        setSelectedCountertop(draftCountertop);
    }
  }, []);

  const toggleAppliance = (id: string) => {
    setSelectedAppliances(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const calculateEstTotal = () => {
      let total = 0;
      selectedAppliances.forEach(id => {
          const app = MOCK_APPLIANCES.find(a => a.id === id);
          if(app) total += app.price;
      });
      return total;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate Network Request
    setTimeout(() => {
      const newOrder = {
        id: Math.floor(Math.random() * 100000).toString(),
        ...formData,
        status: OrderStatus.PENDING,
        files: ['https://picsum.photos/200/300'], // Mock file
        selectedAppliances: selectedAppliances,
        selectedCountertop: selectedCountertop,
        createdAt: new Date().toISOString(),
      };
      
      addOrder(newOrder);
      setLoading(false);
      
      // Clear drafts
      localStorage.removeItem('kitchen_app_draft_appliances');
      localStorage.removeItem('kitchen_app_draft_countertop');
      
      alert(`تم إرسال الطلب بنجاح! رقم طلبك هو ${newOrder.id}.`);
      
      // Redirect to customer dashboard with phone state for auto-login convenience
      navigate('/customer-login', { state: { phone: formData.phone } });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-primary-600 py-6 px-8 text-white">
             <h2 className="text-3xl font-bold">طلب تصميم وتسعير مطبخ</h2>
             <p className="opacity-90 mt-2">املأ النموذج التالي لنقوم بربطك بأفضل معارض المطابخ</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          
          {/* Section 1: Personal Info */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b flex items-center">
                <span className="bg-brand-yellow w-2 h-8 rounded-full ml-3"></span>
                1. المعلومات الأساسية
             </h3>
             <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل</label>
                  <input 
                    required
                    type="text" 
                    name="customerName" 
                    value={formData.customerName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 focus:bg-white transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رقم الجوال</label>
                  <input 
                    required
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange} 
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 focus:bg-white transition"
                    placeholder="05xxxxxxxx"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">المدينة</label>
                  <input 
                    required
                    type="text" 
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange} 
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 focus:bg-white transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الحي</label>
                  <input 
                    required
                    type="text" 
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange} 
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 focus:bg-white transition"
                  />
                </div>
             </div>
          </section>

          {/* Section 2: Measurements */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b flex items-center">
                <span className="bg-brand-blue w-2 h-8 rounded-full ml-3"></span>
                2. تفاصيل القياس والمواد
             </h3>
             <div className="space-y-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">خيار القياس</label>
                    <div className="grid md:grid-cols-3 gap-4">
                      {Object.values(MeasurementType).map((type) => (
                        <label key={type} className={`cursor-pointer border rounded-xl p-4 flex flex-col items-center justify-center transition hover:shadow-md ${formData.measurementType === type ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500' : 'border-gray-200 bg-white'}`}>
                          <input 
                            type="radio" 
                            name="measurementType" 
                            value={type} 
                            checked={formData.measurementType === type}
                            onChange={handleInputChange}
                            className="sr-only"
                          />
                          <span className="font-medium text-center text-gray-800">{type}</span>
                        </label>
                      ))}
                    </div>
                 </div>

                  {formData.measurementType === MeasurementType.TECHNICIAN && (
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                        <Calendar className="ml-2 w-4 h-4 text-brand-brown" />
                        اختر موعداً مناسباً للزيارة
                      </label>
                      <input 
                        type="datetime-local" 
                        name="measurementDate"
                        value={formData.measurementDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border rounded-lg bg-white"
                      />
                    </div>
                  )}

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">نوع المواد المفضل</label>
                     <select 
                       name="material"
                       value={formData.material}
                       onChange={handleInputChange}
                       className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                     >
                       {Object.values(MaterialType).map((mat) => (
                         <option key={mat} value={mat}>{mat}</option>
                       ))}
                     </select>
                   </div>
             </div>
          </section>

          {/* Section 3: Appliances (New) */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b flex items-center justify-between">
                <div className="flex items-center">
                    <span className="bg-brand-brown w-2 h-8 rounded-full ml-3"></span>
                    3. اختر الأجهزة (اختياري)
                </div>
                <div className="flex items-center gap-3">
                   {selectedAppliances.length > 0 && (
                     <button 
                       type="button" 
                       onClick={() => setSelectedAppliances([])} 
                       className="text-xs text-red-500 flex items-center hover:underline"
                     >
                        <Trash2 size={14} className="ml-1"/> مسح الكل
                     </button>
                   )}
                   <span className="text-sm font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full">تم اختيار: {selectedAppliances.length}</span>
                </div>
             </h3>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {MOCK_APPLIANCES.map((app) => (
                    <div 
                       key={app.id} 
                       onClick={() => toggleAppliance(app.id)}
                       className={`relative rounded-xl overflow-hidden border cursor-pointer transition-all group ${selectedAppliances.includes(app.id) ? 'ring-2 ring-primary-500 border-primary-500 shadow-lg' : 'border-gray-200 hover:shadow-md'}`}
                    >
                        <div className="h-32 bg-gray-100">
                             <img src={app.image} alt={app.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                             <h4 className="text-sm font-bold text-gray-800 line-clamp-1">{app.name}</h4>
                             <p className="text-xs text-gray-500 mt-1">{app.price} ر.س</p>
                        </div>
                        {selectedAppliances.includes(app.id) && (
                            <div className="absolute top-2 left-2 bg-primary-500 text-white rounded-full p-1 shadow-md">
                                <CheckCircle size={16} />
                            </div>
                        )}
                        {!selectedAppliances.includes(app.id) && (
                            <div className="absolute top-2 left-2 bg-white/80 rounded-full p-1 opacity-0 group-hover:opacity-100 transition shadow-sm">
                                <Plus size={16} />
                            </div>
                        )}
                    </div>
                ))}
             </div>
             <p className="mt-4 text-sm text-gray-500">
                💡 يمكنك تصفح المزيد من التفاصيل في <a href="#/appliances" className="text-primary-600 underline">كتالوج الأجهزة</a> وإضافتها هنا تلقائياً.
             </p>
          </section>

           {/* Section 4: Countertops (New) */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b flex items-center">
                <span className="bg-gray-500 w-2 h-8 rounded-full ml-3"></span>
                4. اختر السطح (اختياري)
             </h3>
             <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {MOCK_COUNTERTOPS.map((cnt) => (
                    <div 
                       key={cnt.id} 
                       onClick={() => setSelectedCountertop(cnt.id === selectedCountertop ? '' : cnt.id)}
                       className={`relative rounded-xl overflow-hidden border cursor-pointer transition-all ${selectedCountertop === cnt.id ? 'ring-2 ring-primary-500 border-primary-500 shadow-lg' : 'border-gray-200 hover:shadow-md'}`}
                    >
                        <div className="h-32 bg-gray-100">
                             <img src={cnt.image} alt={cnt.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-3">
                             <h4 className="text-sm font-bold text-gray-800">{cnt.name}</h4>
                             <p className="text-xs text-gray-500 mt-1">{cnt.pricePerMeter} ر.س / متر</p>
                        </div>
                         {selectedCountertop === cnt.id && (
                            <div className="absolute top-2 left-2 bg-primary-500 text-white rounded-full p-1 shadow-md">
                                <CheckCircle size={16} />
                            </div>
                        )}
                    </div>
                ))}
             </div>
             <p className="mt-4 text-sm text-gray-500">
                💡 يمكنك تصفح المزيد من التفاصيل في <a href="#/countertops" className="text-primary-600 underline">كتالوج الأسطح</a>.
             </p>
          </section>

          {/* Section 5: Files & Notes */}
          <section>
             <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b flex items-center">
                <span className="bg-primary-500 w-2 h-8 rounded-full ml-3"></span>
                5. الملفات والملاحظات
             </h3>
             
             <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">رفع الملفات (المخطط، صور المكان)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition cursor-pointer group">
                    <Upload className="mx-auto h-12 w-12 text-gray-400 group-hover:text-primary-500 transition" />
                    <p className="mt-2 text-sm text-gray-600">اضغط لرفع الملفات أو اسحبها هنا</p>
                </div>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">تفاصيل المطبخ</label>
                  <textarea 
                    name="kitchenDetails"
                    value={formData.kitchenDetails}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                    placeholder="شكل المطبخ (L, U, Island)، الألوان..."
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ملاحظات عامة</label>
                  <textarea 
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                  ></textarea>
                </div>
             </div>
          </section>

          {/* Summary Footer */}
          <div className="bg-gray-50 -mx-8 -mb-8 p-8 border-t mt-8">
             <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-gray-600">
                    <p>بالضغط على إرسال، أنت توافق على الشروط والأحكام.</p>
                    {calculateEstTotal() > 0 && (
                        <p className="text-sm font-bold text-primary-600 mt-1">
                            مجموع إضافات الأجهزة المختارة: {calculateEstTotal().toLocaleString()} ر.س
                        </p>
                    )}
                </div>
                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full md:w-auto px-12 bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center transition disabled:opacity-50"
                >
                    {loading ? 'جاري الإرسال...' : (
                    <>
                        إرسال الطلب الآن
                        <Send className="mr-2 h-5 w-5" />
                    </>
                    )}
                </button>
             </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default OrderForm;