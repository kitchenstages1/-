export enum OrderStatus {
  PENDING = 'قيد المراجعة',
  DESIGNING = 'تحت التصميم',
  PRICING = 'تحت التسعير',
  READY = 'جاهز',
}

export enum MeasurementType {
  SELF = 'لدى المقاسات فقط',
  TECHNICIAN = 'أريد فني قياس',
  DESIGN_READY = 'لدي تصميم جاهز',
}

export enum MaterialType {
  WOOD = 'خشب',
  ALUMINUM = 'ألمنيوم',
  MIX = 'مزيج (Cladding)',
}

export interface Appliance {
  id: string;
  name: string;
  type: 'fridge' | 'oven' | 'hood' | 'microwave' | 'dishwasher';
  price: number;
  image: string;
  specs: string;
}

export interface Countertop {
  id: string;
  name: string;
  type: 'marble' | 'quartz' | 'industrial';
  thickness: string;
  pricePerMeter: number;
  image: string;
}

export interface Vendor {
  id: string;
  name: string;
  crNumber: string; // Commercial Registration
  city: string;
  status: 'active' | 'inactive';
  password?: string; // Mock password
}

export interface VendorOffer {
  id: string;
  orderId: string;
  vendorId: string;
  finalPrice: number;
  paymentTerms: string;
  durationDays: number;
  warrantyYears: number;
  notes: string;
  attachmentUrl?: string; // Mock URL
  createdAt: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  district: string;
  kitchenDetails: string;
  measurementType: MeasurementType;
  measurementDate?: string; // For technician booking
  files: string[]; // URLs (mocked)
  material: MaterialType;
  selectedAppliances: string[]; // IDs
  selectedCountertop?: string; // ID
  status: OrderStatus;
  adminDesignUrl?: string; // Uploaded by admin
  createdAt: string;
  notes: string;
}

// Simple Auth Context Type
export interface UserSession {
  type: 'customer' | 'vendor' | 'admin' | null;
  id?: string; // Phone for customer, VendorID for vendor
}