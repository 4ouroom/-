import type { ClassInfo, Product, AvailableDate } from './types';

export const CLASSES: ClassInfo[] = [
  {
    id: 1,
    name: '위빙 원데이 클래스',
    description: '타피스트리 위빙 기법을 배워 나만의 미니 벽 장식을 만드는 시간입니다. 다양한 색상의 실을 엮으며 감성적인 인테리어 소품을 완성해보세요.',
    price: 65000,
    imageUrl: 'https://picsum.photos/seed/weaving/400/300',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'DIY 라탄 컵홀더 키트',
    price: 25000,
    imageUrl: 'https://picsum.photos/seed/kit1/400/400',
  },
  {
    id: 2,
    name: '수제 도자기 머그컵 (베이지)',
    price: 32000,
    imageUrl: 'https://picsum.photos/seed/mug/400/400',
  },
  {
    id: 3,
    name: '마크라메 미니 월행잉',
    price: 45000,
    imageUrl: 'https://picsum.photos/seed/wallhanging/400/400',
  },
  {
    id: 4,
    name: '도자기 수저받침 세트',
    price: 18000,
    imageUrl: 'https://picsum.photos/seed/cutleryrest/400/400',
  },
];

export const BOOKING_SCHEDULE: AvailableDate[] = [
  {
    date: '2024-08-15',
    timeSlots: [
      { time: '11:00', available: true },
      { time: '14:00', available: false },
      { time: '17:00', available: true },
    ],
  },
  {
    date: '2024-08-16',
    timeSlots: [
      { time: '11:00', available: false },
      { time: '14:00', available: true },
      { time: '17:00', available: true },
    ],
  },
  {
    date: '2024-08-17',
    timeSlots: [
      { time: '11:00', available: true },
      { time: '14:00', available: true },
      { time: '17:00', available: false },
    ],
  },
  {
    date: '2024-08-18',
    timeSlots: [
      { time: '11:00', available: true },
      { time: '14:00', available: true },
      { time: '17:00', available: true },
    ],
  },
];
