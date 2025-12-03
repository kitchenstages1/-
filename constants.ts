import { Appliance, Countertop, Vendor } from './types';

export const MOCK_APPLIANCES: Appliance[] = [
  { 
    id: 'app_1', 
    name: 'ثلاجة دولاب 4 أبواب (ستيل)', 
    type: 'fridge', 
    price: 6500, 
    specs: 'انفيرتر، سعة 500 لتر، توزيع برودة متساوي، ضمان 10 سنوات', 
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d58b794a?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'app_2', 
    name: 'فرن بلت إن إيطالي 90 سم', 
    type: 'oven', 
    price: 4200, 
    specs: 'كهرباء، شواية، مروحة توزيع حرارة، زجاج مزدوج، أمان كامل', 
    image: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'app_3', 
    name: 'شفاط مطبخ ديكوري T-Shape', 
    type: 'hood', 
    price: 1450, 
    specs: 'قوة شفط 1000 م3/ساعة، تحكم باللمس، إضاءة LED، فلاتر قابلة للغسل', 
    image: 'https://plus.unsplash.com/premium_photo-1680196763428-2f1d977e2318?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'app_4', 
    name: 'غسالة صحون مدمجة 8 برامج', 
    type: 'dishwasher', 
    price: 2800, 
    specs: '14 مكان، توفير للمياه والطاقة، خاصية التعقيم، تشغيل صامت', 
    image: 'https://images.unsplash.com/photo-1585832770485-e68a5dbfad52?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'app_5', 
    name: 'مايكرويف بلت إن 30 لتر', 
    type: 'microwave', 
    price: 950, 
    specs: 'شواية، إذابة ثلج، تحكم رقمي، قفل أمان للأطفال', 
    image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&q=80&w=800' 
  },
];

export const MOCK_COUNTERTOPS: Countertop[] = [
  { 
    id: 'cnt_1', 
    name: 'رخام بيانكو إيطالي (Carrara)', 
    type: 'marble', 
    thickness: '2 سم', 
    pricePerMeter: 450, 
    image: 'https://images.unsplash.com/photo-1618221639211-c7e57c8d9f1a?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'cnt_2', 
    name: 'كوارتز كلكتا جولد (Calacatta)', 
    type: 'quartz', 
    thickness: '2 سم', 
    pricePerMeter: 850, 
    image: 'https://images.unsplash.com/photo-1595411425732-e69c1c68e227?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'cnt_3', 
    name: 'جرانيت جالاكسي أسود', 
    type: 'industrial', 
    thickness: '2 سم', 
    pricePerMeter: 600, 
    image: 'https://images.unsplash.com/photo-1622372738946-a2872e9d29b7?auto=format&fit=crop&q=80&w=800' 
  },
  { 
    id: 'cnt_4', 
    name: 'بورسلان خشبي مقاوم', 
    type: 'industrial', 
    thickness: '1.2 سم', 
    pricePerMeter: 550, 
    image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=800' 
  },
];

export const MOCK_VENDORS: Vendor[] = [
  { id: 'v_1', name: 'مطابخ القمة', crNumber: '1010123456', city: 'الرياض', status: 'active', password: '123' },
  { id: 'v_2', name: 'لمسات فنية', crNumber: '1010987654', city: 'جدة', status: 'active', password: '123' },
];