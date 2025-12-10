import type { Transaction, Category, Budget } from "@/types";
import {
  Landmark,
  PiggyBank,
  Gift,
  Car,
  UtensilsCrossed,
  Receipt,
  Home,
  Film,
  Dumbbell
} from "lucide-react";

export const incomeCategories: Category[] = [
  { value: 'gaji', label: 'Gaji', icon: Landmark },
  { value: 'investasi', label: 'Investasi', icon: PiggyBank },
  { value: 'hadiah', label: 'Hadiah', icon: Gift },
  { value: 'lainnya', label: 'Lainnya', icon: Landmark },
];

export const expenseCategories: Category[] = [
  { value: 'makanan', label: 'Makanan & Minuman', icon: UtensilsCrossed },
  { value: 'transportasi', label: 'Transportasi', icon: Car },
  { value: 'tagihan', label: 'Tagihan', icon: Receipt },
  { value: 'rumah', label: 'Kebutuhan Rumah', icon: Home },
  { value: 'hiburan', label: 'Hiburan', icon: Film },
  { value: 'kesehatan', label: 'Kesehatan', icon: Dumbbell },
  { value: 'lainnya', label: 'Lainnya', icon: Receipt },
];

export const mockTransactions: Transaction[] = [
  { id: '1', type: 'income', category: 'gaji', amount: 5000000, date: new Date().toISOString(), description: 'Gaji bulanan' },
  { id: '2', type: 'expense', category: 'makanan', amount: 35000, date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), description: 'Makan siang' },
  { id: '3', type: 'expense', category: 'transportasi', amount: 150000, date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), description: 'Bensin motor' },
  { id: '4', type: 'expense', category: 'tagihan', amount: 350000, date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), description: 'Tagihan internet' },
  { id: '5', type: 'income', category: 'hadiah', amount: 250000, date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), description: 'Ulang tahun' },
  { id: '6', type: 'expense', category: 'hiburan', amount: 120000, date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), description: 'Tiket bioskop' },
  { id: '7', type: 'expense', category: 'makanan', amount: 250000, date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(), description: 'Belanja mingguan' },
];

export const mockBudgets: Budget[] = [
    { id: '1', category: 'makanan', amount: 2000000, spent: 850000 },
    { id: '2', category: 'transportasi', amount: 500000, spent: 300000 },
    { id: '3', category: 'hiburan', amount: 750000, spent: 400000 },
    { id: '4', category: 'tagihan', amount: 1000000, spent: 950000 },
];
