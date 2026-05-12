import type { ProductData } from '@/entities/product';
import { withBasePath } from '@/shared/config/basePath';

const demo = (file: string) => withBasePath(`/demo-products/${file}`);

const variant = (id: number, image: string) => ({
  id,
  weight: '1 кг',
  price: 1200 + id * 100,
  oldprice: id % 2 === 0 ? 1500 + id * 100 : null,
  stock: 10,
  image,
});

export const mockNewsProducts: ProductData[] = [
  {
    id: 101,
    name: 'Демо-товар 1',
    slug: 'demo-1',
    variants: [variant(1, demo('p1.webp'))],
  },
  {
    id: 102,
    name: 'Демо-товар 2',
    slug: 'demo-2',
    variants: [variant(2, demo('p2.webp'))],
  },
  {
    id: 103,
    name: 'Демо-товар 3',
    slug: 'demo-3',
    variants: [variant(3, demo('p3.webp'))],
  },
  {
    id: 104,
    name: 'Демо-товар 4',
    slug: 'demo-4',
    variants: [variant(4, demo('p2.webp'))],
  },
  {
    id: 105,
    name: 'Демо-товар 5',
    slug: 'demo-5',
    variants: [variant(5, demo('p3.webp'))],
  },
];

export const mockHitsProducts: ProductData[] = [
  {
    id: 201,
    name: 'Хит 1',
    slug: 'hit-1',
    variants: [
      variant(4, demo('p2.webp')),
      { id: 5, weight: '3 кг', price: 3200, oldprice: null, stock: 3, image: demo('p3.webp') },
    ],
  },
  {
    id: 202,
    name: 'Хит 2',
    slug: 'hit-2',
    variants: [variant(6, demo('p1.webp'))],
  },
  {
    id: 203,
    name: 'Хит 3',
    slug: 'hit-3',
    variants: [variant(7, demo('p3.webp'))],
  },
  {
    id: 204,
    name: 'Хит 4',
    slug: 'hit-4',
    variants: [variant(8, demo('p2.webp'))],
  },
  {
    id: 205,
    name: 'Хит 5',
    slug: 'hit-5',
    variants: [variant(9, demo('p2.webp'))],
  },
];
