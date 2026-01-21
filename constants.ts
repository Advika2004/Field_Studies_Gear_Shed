
import { Member, GearItem, CheckoutRecord } from './types';

export const MEMBERS: Member[] = [
  {
    id: 'MEMBER-001',
    name: 'Ryan Martinez',
    email: 'ryan@university.edu',
    phone: '555-0101',
    year: 'Junior',
    avatar: 'https://i.pravatar.cc/150?img=12'
  },
  {
    id: 'MEMBER-002',
    name: 'Sarah Johnson',
    email: 'sarah@university.edu',
    phone: '555-0102',
    year: 'Senior',
    avatar: 'https://i.pravatar.cc/150?img=5'
  }
];

export const INITIAL_GEAR_ITEMS: GearItem[] = [
  {
    id: 'TAG-001',
    name: 'Tent - REI Half Dome 2',
    category: 'Tents',
    imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800&h=600',
    location: 'Shelf A1',
    description: 'A classic 2-person tent, easy to pitch and built for mountain weather.',
    status: 'checked_out',
    quantity: 1
  },
  {
    id: 'TAG-002',
    name: 'Sleeping Bag - Marmot 15°',
    category: 'Sleeping Bags',
    imageUrl: 'https://images.unsplash.com/photo-1487730116645-74489c95b41b?auto=format&fit=crop&q=80&w=800&h=600',
    location: 'Bin 3',
    description: 'Warm synthetic sleeping bag for chilly alpine nights.',
    status: 'available',
    quantity: 1
  },
  {
    id: 'TAG-003',
    name: 'Backpack - Osprey Atmos 65L',
    category: 'Backpacks',
    imageUrl: 'https://images.unsplash.com/photo-1622260614927-2ff5a3a7c6b3?auto=format&fit=crop&q=80&w=800&h=600',
    location: 'Shelf B2',
    description: 'Heavy duty hiking pack with industry-leading suspension.',
    status: 'available',
    quantity: 1
  }
];

export const HERO_IMAGES = {
  welcome: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80',
  member: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
  success: 'https://images.unsplash.com/photo-1472791108553-c9405341e398?w=1600&q=80'
};

export const INITIAL_CHECKOUTS: CheckoutRecord[] = [
  {
    id: 'CO-001',
    memberId: 'MEMBER-002',
    memberName: 'Sarah Johnson',
    itemId: 'TAG-001',
    itemName: 'Tent - REI Half Dome 2',
    checkoutDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    returnDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  }
];

export const CATEGORIES = ['Tents', 'Sleeping Bags', 'Backpacks', 'Cooking', 'Water', 'Other'];

export const THEME = {
  primary: '#2D3E2C',
  secondary: '#8B9D83',
  accent: '#C4A57B',
  background: '#FFFEF2',
  adminBackground: '#F5F5DC',
  danger: '#C77B6B'
};
