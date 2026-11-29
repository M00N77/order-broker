import type { IProduct } from './types.js';

export const mockProducts: IProduct[] = [
    {
        id: '1',
        name: 'Клавиатура',
        price: 4500,
        createdAt: '2026-11-01T10:00:00.000Z',
        total: 12,
        sellerId: 'seller-1',
    },
    {
        id: '2',
        name: 'Мышь',
        price: 1900,
        createdAt: '2026-11-05T12:30:00.000Z',
        total: 30,
        sellerId: 'seller-1',
    },
    {
        id: '3',
        name: 'Монитор',
        price: 21000,
        createdAt: '2026-11-10T09:15:00.000Z',
        total: 5,
        sellerId: 'seller-2',
    },
    {
        id: '4',
        name: 'Наушники',
        price: 6700,
        createdAt: '2026-11-18T16:45:00.000Z',
        total: 0,
        sellerId: 'seller-3',
    },
];
