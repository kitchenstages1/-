import React, { useState } from 'react';
import { useStore } from '../store';
import { OrderStatus, Order } from '../types';
import { analyzeKitchenRequirements } from '../services/geminiService';
import { BrainCircuit, Loader2, UploadCloud } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { orders, updateOrderStatus } = useStore();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  const handleStatusChange = (status: OrderStatus) => {
    if (selectedOrder) {
      updateOrderStatus(selectedOrder.id, status);
      // Update local state to reflect change immediately in UI
      setSelectedOrder({ ...selectedOrder, status });
    }
  };

  const handleAiAnalyze = async () => {
    if (!selectedOrder) return;
    setLoadingAi(true);
    setAiAnalysis('');
    const result = await analyzeKitchenRequirements(selectedOrder);
    setAiAnalysis(result);
    setLoadingAi(false);
  };

  // Upload Design Simulation
  const handleUploadDesign = () => {
     if(selectedOrder) {
         updateOrderStatus(selectedOrder.id, OrderStatus.PRICING, "https://picsum.photos/800/600?design=true");
         alert("تم رفع التصميم وتحويل الحالة إلى 'تحت التسعير'");
         setSelectedOrder(null);
     }
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-4">لوحة تحكم الإدارة</h1>
      
      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar List */}
        <div className="col-span-12 md:col-span-4 bg-white rounded-xl shadow h-fit max-h-[80vh] overflow-y-auto">
          {orders.map(order => (
            <div 
              key={order.id} 
              onClick={() => { setSelectedOrder(order); setAiAnalysis(''); }}
              className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${selectedOrder?.id === order.id ? 'bg-primary-50 border-r-4 border-r-primary-500' : ''}`}
            >
              <div className="flex justify-between items-center mb-1">
                 <span className="font-bold">#{order.id}</span>
                 <span className="text-xs bg-gray-200 px-2 py-1 rounded">{order.status}</span>
              </div>
              <p className="text-sm text-gray-600">{order.customerName}</p>
              <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
          ))}
        </div>

        {/* Detail View */}
        <div className="col-span-12 md:col-span-8">
           {selectedOrder ? (
             <div className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-start mb-6">
                   <div>
                     <h2 className="text-2xl font-bold text-gray-800">تفاصيل الطلب #{selectedOrder.id}</h2>
                     <p className="text-gray-500">العميل: {selectedOrder.customerName} | {selectedOrder.phone}</p>
                   </div>
                   <div className="flex gap-2">
                      {Object.values(OrderStatus).map(status => (
                        <button 
                          key={status}
                          onClick={() => handleStatusChange(status)}
                          className={`text-xs px-3 py-1 rounded border ${selectedOrder.status === status ? 'bg-gray-800 text-white' : 'bg-white hover:bg-gray-100'}`}
                        >
                          {status}
                        </button>
                      ))}
                   </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6 text-sm">
                   <div className="bg-gray-50 p-4 rounded">
                      <p><strong>المدينة:</strong> {selectedOrder.city} - {selectedOrder.district}</p>
                      <p><strong>المواد:</strong> {selectedOrder.material}</p>
                      <p><strong>القياس:</strong> {selectedOrder.measurementType}</p>
                   </div>
                   <div className="bg-gray-50 p-4 rounded">
                      <p><strong>تفاصيل المطبخ:</strong> {selectedOrder.kitchenDetails}</p>
                      <p><strong>ملاحظات:</strong> {selectedOrder.notes}</p>
                   </div>
                </div>

                {/* Actions Area */}
                <div className="space-y-6">
                   {/* 1. AI Analysis */}
                   <div className="border rounded-xl p-4 border-purple-100 bg-purple-50">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold text-purple-800 flex items-center">
                          <BrainCircuit className="ml-2 w-5 h-5" />
                          تحليل الذكاء الاصطناعي (Gemini)
                        </h3>
                        <button 
                          onClick={handleAiAnalyze}
                          disabled={loadingAi}
                          className="text-xs bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 disabled:opacity-50"
                        >
                          {loadingAi ? <Loader2 className="animate-spin w-4 h-4"/> : 'تحليل الطلب'}
                        </button>
                      </div>
                      
                      {aiAnalysis && (
                        <div className="bg-white p-3 rounded text-gray-700 text-sm whitespace-pre-line border border-purple-100">
                          {aiAnalysis}
                        </div>
                      )}
                   </div>

                   {/* 2. Upload Design */}
                   <div className="border rounded-xl p-4 border-blue-100 bg-blue-50">
                      <h3 className="font-bold text-blue-800 mb-2 flex items-center">
                        <UploadCloud className="ml-2 w-5 h-5" />
                        رفع التصميم المبدئي
                      </h3>
                      <p className="text-xs text-gray-500 mb-4">عند رفع التصميم، سيتم تغيير حالة الطلب تلقائياً إلى "تحت التسعير" وسيتمكن المعرض من رؤية الطلب.</p>
                      <button 
                        onClick={handleUploadDesign}
                        className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm font-bold"
                      >
                         محاكاة رفع التصميم وإتاحته للتسعير
                      </button>
                   </div>
                </div>

             </div>
           ) : (
             <div className="h-full flex items-center justify-center text-gray-400 bg-white rounded-xl shadow p-10">
                اختر طلباً من القائمة لعرض التفاصيل
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;