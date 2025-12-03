import React, { useState } from 'react';
import { useStore } from '../store';
import { Vendor, VendorOffer } from '../types';
import { AlertCircle, CheckCircle, FileText, Trash2, History } from 'lucide-react';

const VendorDashboard: React.FC = () => {
  const [vendorId, setVendorId] = useState('');
  const [activeVendor, setActiveVendor] = useState<Vendor | null>(null);
  const { vendors, orders, addOffer, deleteOffer, offers } = useStore();

  // Simple Vendor Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const vendor = vendors.find(v => v.id === vendorId);
    if (vendor) setActiveVendor(vendor);
    else alert('رقم المعرض غير صحيح');
  };

  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [offerForm, setOfferForm] = useState({
    finalPrice: 0,
    paymentTerms: '',
    durationDays: 0,
    warrantyYears: 0,
    notes: '',
  });

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeVendor || !selectedOrder) return;

    const newOffer: VendorOffer = {
      id: Math.random().toString(36).substr(2, 9),
      orderId: selectedOrder,
      vendorId: activeVendor.id,
      ...offerForm,
      createdAt: new Date().toISOString()
    };
    
    addOffer(newOffer);
    setSelectedOrder(null);
    setOfferForm({ finalPrice: 0, paymentTerms: '', durationDays: 0, warrantyYears: 0, notes: '' }); // Reset form
    alert('تم إرسال العرض بنجاح!');
  };

  const handleDeleteOffer = (offerId: string) => {
    if (window.confirm("هل أنت متأكد من رغبتك في حذف هذا العرض؟ لا يمكن التراجع عن هذا الإجراء.")) {
      deleteOffer(offerId);
    }
  };

  if (!activeVendor) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
           <h2 className="text-2xl font-bold mb-4">دخول المعرض</h2>
           <p className="mb-4 text-sm text-gray-500">جرب الدخول بـ: v_1 أو v_2</p>
           <form onSubmit={handleLogin}>
             <input 
              type="text" 
              placeholder="معرف المعرض (Vendor ID)" 
              className="w-full border p-2 rounded mb-4"
              value={vendorId}
              onChange={e => setVendorId(e.target.value)}
             />
             <button className="w-full bg-kitchen-dark text-white p-2 rounded">دخول</button>
           </form>
        </div>
      </div>
    );
  }

  // Filter orders available for pricing
  const availableOrders = orders.filter(o => 
    // Show orders that don't already have an offer from this vendor
    !offers.some(off => off.orderId === o.id && off.vendorId === activeVendor.id)
  );

  // My submitted offers
  const myOffers = offers.filter(o => o.vendorId === activeVendor.id);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-3xl font-bold text-gray-800">لوحة المعرض</h1>
           <p className="text-gray-500">أهلاً، {activeVendor.name}</p>
        </div>
        <button onClick={() => setActiveVendor(null)} className="text-red-500">خروج</button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Orders List */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section: New Requests */}
          <div>
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <AlertCircle className="ml-2 w-5 h-5 text-primary-600" />
              الطلبات المتاحة للتسعير
            </h2>
            {availableOrders.length === 0 ? (
              <div className="p-8 text-center bg-gray-50 rounded-xl border border-dashed">
                <p className="text-gray-500">لا توجد طلبات جديدة حالياً.</p>
              </div>
            ) : (
              <div className="grid gap-4">
              {availableOrders.map(order => (
                <div key={order.id} className={`bg-white rounded-xl shadow-sm border p-6 cursor-pointer transition ${selectedOrder === order.id ? 'ring-2 ring-primary-500' : 'hover:shadow-md'}`} onClick={() => setSelectedOrder(order.id)}>
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-lg">طلب #{order.id}</span>
                    <span className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-600">{order.city}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                    <div>
                      <span className="block text-gray-400 text-xs">رقم العميل (آخر 4)</span>
                      {order.phone.slice(-4)}****
                    </div>
                    <div>
                      <span className="block text-gray-400 text-xs">المواد</span>
                      {order.material}
                    </div>
                    <div className="col-span-2">
                       <span className="block text-gray-400 text-xs">ملاحظات</span>
                       {order.notes || 'لا يوجد'}
                    </div>
                  </div>
                  {selectedOrder === order.id && (
                    <div className="text-primary-600 text-sm font-bold flex items-center">
                      <CheckCircle size={16} className="ml-1" />
                       تم تحديد هذا الطلب لتقديم العرض
                    </div>
                  )}
                </div>
              ))}
              </div>
            )}
          </div>

          {/* Section: My Submitted Offers */}
          <div>
            <h2 className="text-xl font-bold mb-4 flex items-center border-t pt-8">
              <History className="ml-2 w-5 h-5 text-gray-600" />
              عروضي المرسلة
            </h2>
            {myOffers.length === 0 ? (
               <p className="text-gray-500 text-sm">لم تقم بإرسال أي عروض حتى الآن.</p>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                <table className="w-full text-right">
                  <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                    <tr>
                      <th className="p-4">رقم الطلب</th>
                      <th className="p-4">السعر المقدم</th>
                      <th className="p-4">التاريخ</th>
                      <th className="p-4">إجراءات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {myOffers.map(offer => (
                      <tr key={offer.id} className="hover:bg-gray-50">
                         <td className="p-4 font-bold">#{offer.orderId}</td>
                         <td className="p-4 text-green-700 font-bold">{offer.finalPrice.toLocaleString()} ر.س</td>
                         <td className="p-4 text-sm text-gray-500">{new Date(offer.createdAt).toLocaleDateString()}</td>
                         <td className="p-4">
                           <button 
                             onClick={() => handleDeleteOffer(offer.id)}
                             className="text-red-500 hover:bg-red-50 p-2 rounded-full transition"
                             title="حذف العرض"
                           >
                              <Trash2 size={18} />
                           </button>
                         </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>

        {/* Offer Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24 border border-gray-200">
            <h3 className="text-lg font-bold mb-4 flex items-center">
               <FileText className="ml-2" />
               رفع عرض السعر
            </h3>
            
            {!selectedOrder ? (
              <div className="text-gray-500 text-sm text-center py-10 bg-gray-50 rounded">
                <AlertCircle className="mx-auto mb-2" />
                اختر طلباً من القائمة لتقديم عرض
              </div>
            ) : (
              <form onSubmit={handleOfferSubmit} className="space-y-4">
                <div className="p-3 bg-primary-50 rounded-lg text-sm text-primary-800 mb-4 border border-primary-100">
                   تقديم عرض للطلب رقم <strong>#{selectedOrder}</strong>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">السعر النهائي (ريال)</label>
                  <input type="number" required className="w-full border p-2 rounded" 
                    value={offerForm.finalPrice} onChange={e => setOfferForm({...offerForm, finalPrice: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">مدة التنفيذ (أيام)</label>
                  <input type="number" required className="w-full border p-2 rounded"
                    value={offerForm.durationDays} onChange={e => setOfferForm({...offerForm, durationDays: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">مدة الضمان (سنوات)</label>
                  <input type="number" required className="w-full border p-2 rounded"
                     value={offerForm.warrantyYears} onChange={e => setOfferForm({...offerForm, warrantyYears: Number(e.target.value)})}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase">تفاصيل الدفعات</label>
                  <input type="text" placeholder="مثلاً: 50% مقدم، 50% عند الاستلام" required className="w-full border p-2 rounded"
                    value={offerForm.paymentTerms} onChange={e => setOfferForm({...offerForm, paymentTerms: e.target.value})}
                  />
                </div>
                <div>
                   <label className="text-xs font-bold text-gray-500 uppercase">ملاحظات إضافية</label>
                   <textarea className="w-full border p-2 rounded" rows={3}
                    value={offerForm.notes} onChange={e => setOfferForm({...offerForm, notes: e.target.value})}
                   ></textarea>
                </div>
                <button className="w-full bg-green-600 text-white font-bold py-3 rounded hover:bg-green-700 shadow-lg">
                  إرسال العرض
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default VendorDashboard;