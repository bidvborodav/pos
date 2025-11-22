import type { Table, MenuItem, MenuCategory, PopularItem } from '../types'

export const mockTables: Table[] = [
  {
    id: '1',
    number: 1,
    capacity: 4,
    status: 'available',
    updatedAt: new Date(),
  },
  {
    id: '2',
    number: 2,
    capacity: 2,
    status: 'available',
    updatedAt: new Date(),
  },
  {
    id: '3',
    number: 3,
    capacity: 6,
    status: 'in_use',
    guestCount: 4,
    updatedAt: new Date(Date.now() - 20 * 60 * 1000), // 20 minutes ago
  },
  {
    id: '4',
    number: 4,
    capacity: 4,
    status: 'in_use',
    guestCount: 2,
    updatedAt: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
  },
  {
    id: '5',
    number: 5,
    capacity: 2,
    status: 'ordered',
    guestCount: 2,
    updatedAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
  },
  {
    id: '6',
    number: 6,
    capacity: 8,
    status: 'available',
    updatedAt: new Date(),
  },
  {
    id: '7',
    number: 7,
    capacity: 4,
    status: 'waiting',
    guestCount: 3,
    updatedAt: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
  },
  {
    id: '8',
    number: 8,
    capacity: 4,
    status: 'available',
    updatedAt: new Date(),
  },
]

export const mockCategories: MenuCategory[] = [
  { id: '1', name: 'Appetizers', displayOrder: 1 },
  { id: '2', name: 'Main Courses', displayOrder: 2 },
  { id: '3', name: 'Sides', displayOrder: 3 },
  { id: '4', name: 'Drinks', displayOrder: 4 },
  { id: '5', name: 'Desserts', displayOrder: 5 },
]

export const mockMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Caesar Salad',
    description: 'Fresh romaine, parmesan, croutons, Caesar dressing',
    price: 8.99,
    category: 'Appetizers',
    isActive: true,
  },
  {
    id: '2',
    name: 'Garlic Bread',
    description: 'Toasted artisan bread with garlic butter',
    price: 5.99,
    category: 'Appetizers',
    isActive: true,
  },
  {
    id: '3',
    name: 'Grilled Salmon',
    description: 'Atlantic salmon with lemon herb butter, seasonal vegetables',
    price: 24.99,
    category: 'Main Courses',
    isActive: true,
    isNew: true,
  },
  {
    id: '4',
    name: 'Burger Supreme',
    description: 'Angus beef, lettuce, tomato, onion, special sauce',
    price: 14.99,
    category: 'Main Courses',
    isActive: true,
    modifiers: [
      {
        id: 'm1',
        name: 'Size',
        options: [
          { id: 'o1', name: 'Regular', priceAdjustment: 0 },
          { id: 'o2', name: 'Large', priceAdjustment: 3 },
        ],
      },
      {
        id: 'm2',
        name: 'Add-ons',
        options: [
          { id: 'o3', name: 'Bacon', priceAdjustment: 1.5 },
          { id: 'o4', name: 'Avocado', priceAdjustment: 1 },
          { id: 'o5', name: 'Extra Cheese', priceAdjustment: 0.5 },
        ],
      },
    ],
  },
  {
    id: '5',
    name: 'Pasta Carbonara',
    description: 'Spaghetti, bacon, eggs, parmesan, black pepper',
    price: 16.99,
    category: 'Main Courses',
    isActive: true,
  },
  {
    id: '6',
    name: 'French Fries',
    description: 'Crispy golden fries',
    price: 4.99,
    category: 'Sides',
    isActive: true,
  },
  {
    id: '7',
    name: 'Steamed Vegetables',
    description: 'Seasonal vegetable medley',
    price: 5.99,
    category: 'Sides',
    isActive: true,
  },
  {
    id: '8',
    name: 'Iced Tea',
    description: 'Freshly brewed, sweetened or unsweetened',
    price: 2.99,
    category: 'Drinks',
    isActive: true,
  },
  {
    id: '9',
    name: 'Soft Drink',
    description: 'Coca-Cola, Sprite, Fanta',
    price: 2.99,
    category: 'Drinks',
    isActive: true,
  },
  {
    id: '10',
    name: 'Chocolate Cake',
    description: 'Rich chocolate layer cake with ganache',
    price: 7.99,
    category: 'Desserts',
    isActive: true,
  },
  {
    id: '11',
    name: 'Ice Cream',
    description: 'Vanilla, chocolate, or strawberry',
    price: 4.99,
    category: 'Desserts',
    isActive: true,
  },
]

export const mockPopularItems: PopularItem[] = [
  {
    id: 'p1',
    menuItemId: '6',
    displayName: 'Fries',
    price: 4.99,
    displayOrder: 1,
  },
  {
    id: 'p2',
    menuItemId: '9',
    displayName: 'Soft Drink',
    price: 2.99,
    displayOrder: 2,
  },
  {
    id: 'p3',
    menuItemId: '2',
    displayName: 'Garlic Bread',
    price: 5.99,
    displayOrder: 3,
  },
  {
    id: 'p4',
    menuItemId: '10',
    displayName: 'Dessert',
    price: 7.99,
    displayOrder: 4,
  },
]
