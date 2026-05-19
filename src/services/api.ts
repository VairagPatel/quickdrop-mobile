import axios from 'axios';
import { Product, Order, CartItem } from '../types';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.29.28:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await api.get('/api/products');
  return data;
};

export const createOrder = async (items: CartItem[]): Promise<Order> => {
  const orderData = {
    items: items.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
      price: item.product.price,
    })),
    total: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    status: 'confirmed',
  };
  const { data } = await api.post('/api/orders', orderData);
  return data;
};
