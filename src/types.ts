export type CategoryType = 
  | 'ALL'
  | 'VEGETABLES'
  | 'FRUITS'
  | 'GRAINS'
  | 'SPICES'
  | 'PULSES'
  | 'ORGANIC'
  | 'FARM INPUTS';

export type RegionType = 
  | 'ALL'
  | 'ERODE'
  | 'COIMBATORE'
  | 'SALEM'
  | 'THANJAVUR'
  | 'MADURAI'
  | 'NILGIRIS'
  | 'THENI';

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  origin: string;
  region: RegionType;
  farmId: string;
  farmName: string;
  price: number;
  unit: string;
  stockKg: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isFreshToday: boolean;
  harvestTime: string; // e.g. "Harvested Today, 6:00 AM"
  organic: boolean;
  deliveryHours: number; // e.g. 24 or 48
  qualityGrade: 'Grade A+' | 'Grade A' | 'Export Quality';
  traceabilityCode: string;
  description: string;
  minOrderKg: number;
}

export interface Farm {
  id: string;
  name: string;
  region: RegionType;
  location: string;
  rating: number;
  totalHectares: number;
  crops: string[];
  verified: boolean;
  manager: string;
  phone: string;
  image: string;
  deliverySpeed: string;
  activeHarvestsCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  category: CategoryType;
  region: RegionType;
  minPrice: number;
  maxPrice: number;
  organicOnly: boolean;
  inStockOnly: boolean;
  deliveryMaxHours: number;
  searchQuery: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: 'Processing' | 'Quality Check' | 'In Logistics' | 'Delivered';
  trackingId: string;
  address: string;
  paymentMethod: string;
  estimatedDelivery: string;
}

export interface TraceabilityData {
  batchCode: string;
  productName: string;
  farmName: string;
  location: string;
  harvestTime: string;
  moistureContent: string;
  pesticideTest: string;
  qualityScore: string;
  inspectorName: string;
  transitTemperature: string;
  packagingTime: string;
  expectedArrival: string;
}
