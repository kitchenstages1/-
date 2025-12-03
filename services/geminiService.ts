import { GoogleGenAI } from "@google/genai";
import { Order } from "../types";

// Helper to safely get API key (simulated for client-side demo if needed, 
// in production strictly server-side)
const getApiKey = () => process.env.API_KEY || ''; 

export const analyzeKitchenRequirements = async (order: Order): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) return "API Key missing. Cannot generate analysis.";

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      تصرف كمستشار تصميم مطابخ خبير.
      لديك طلب مطبخ بالتفاصيل التالية:
      - نوع القياس: ${order.measurementType}
      - المواد المفضلة: ${order.material}
      - المدينة: ${order.city}
      - ملاحظات العميل: ${order.notes}
      
      قدم ملخصاً احترافياً قصيرًا (3-4 نقاط) للمعرض الذي سيقوم بالتسعير، يتضمن نصائح للتصميم بناءً على المواد المختارة.
      اجعل الرد باللغة العربية وبنبرة مهنية.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "لم يتم إنشاء تحليل.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "حدث خطأ أثناء تحليل المتطلبات.";
  }
};