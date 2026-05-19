export interface Product {
  id: string;
  name: string;
  emoji: string;
  price: number;
  category: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'confirmed' | 'picking' | 'dispatched' | 'delivered';
  createdAt: string;
}

export type RootStackParamList = {
  MainTabs: undefined;
  Tracking: { orderId: string };
  RiderTabs: undefined;
  RiderDelivery: { order: any };
};

export type TabParamList = {
  Home: undefined;
  Cart: undefined;
  Orders: undefined;
  Profile: undefined;
};

export type RiderTabParamList = {
  RiderHome: undefined;
  RiderEarnings: undefined;
  RiderProfile: undefined;
};
