import { useState, useEffect } from 'react';
import { Order, VendorOffer, Vendor, OrderStatus } from './types';
import { MOCK_VENDORS } from './constants';

const STORAGE_KEYS = {
  ORDERS: 'kitchen_app_orders',
  OFFERS: 'kitchen_app_offers',
  VENDORS: 'kitchen_app_vendors',
};

// Initialize helper
const getStorage = <T,>(key: string, defaultVal: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) return defaultVal;
  try {
    return JSON.parse(stored);
  } catch {
    return defaultVal;
  }
};

const setStorage = <T,>(key: string, val: T) => {
  localStorage.setItem(key, JSON.stringify(val));
};

export const useStore = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [offers, setOffers] = useState<VendorOffer[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);

  // Load initial data
  useEffect(() => {
    setOrders(getStorage<Order[]>(STORAGE_KEYS.ORDERS, []));
    setOffers(getStorage<VendorOffer[]>(STORAGE_KEYS.OFFERS, []));
    
    // Initialize Mock Vendors if empty
    const storedVendors = getStorage<Vendor[]>(STORAGE_KEYS.VENDORS, []);
    if (storedVendors.length === 0) {
      setVendors(MOCK_VENDORS);
      setStorage(STORAGE_KEYS.VENDORS, MOCK_VENDORS);
    } else {
      setVendors(storedVendors);
    }
  }, []);

  const addOrder = (order: Order) => {
    const newOrders = [order, ...orders];
    setOrders(newOrders);
    setStorage(STORAGE_KEYS.ORDERS, newOrders);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, designUrl?: string) => {
    const newOrders = orders.map(o => {
      if (o.id === orderId) {
        return {
           ...o, 
           status, 
           adminDesignUrl: designUrl ? designUrl : o.adminDesignUrl 
        };
      }
      return o;
    });
    setOrders(newOrders);
    setStorage(STORAGE_KEYS.ORDERS, newOrders);
  };

  const addOffer = (offer: VendorOffer) => {
    const newOffers = [...offers, offer];
    setOffers(newOffers);
    setStorage(STORAGE_KEYS.OFFERS, newOffers);
  };

  const deleteOffer = (offerId: string) => {
    const newOffers = offers.filter(o => o.id !== offerId);
    setOffers(newOffers);
    setStorage(STORAGE_KEYS.OFFERS, newOffers);
  };

  const getOffersForOrder = (orderId: string) => {
    return offers.filter(o => o.orderId === orderId);
  };
  
  const getVendorByCR = (crPart: string) => {
      return vendors.find(v => v.crNumber.endsWith(crPart));
  }
  
  const getVendorById = (id: string) => {
      return vendors.find(v => v.id === id);
  }

  return {
    orders,
    offers,
    vendors,
    addOrder,
    updateOrderStatus,
    addOffer,
    deleteOffer,
    getOffersForOrder,
    getVendorByCR,
    getVendorById
  };
};