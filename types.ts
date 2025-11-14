
export type Page = 'home' | 'about' | 'booking' | 'products' | 'contact';

export interface ClassInfo {
  id: number;
  name: string;
  description: string;
  price: number; // per person
  imageUrl: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface AvailableDate {
  date: string;
  timeSlots: TimeSlot[];
}
