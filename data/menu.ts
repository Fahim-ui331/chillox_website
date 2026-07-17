
import { Category, MenuItem } from '../types';

export const MENU_DATA: MenuItem[] = [
  // Combos
  { id: 'c1', category: Category.COMBOS, name: 'Combo 1: Chicken Burger With French Fries', price: 315, description: '1:1 - Consists of 1 pc chicken burger & small french fries', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1000', isPopular: true },
  
  // Burgers
  { id: 'b1', category: Category.BURGERS, name: 'Beef/Chicken Burger', price: 235, description: 'Beef/Chicken patty with special sauce', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000' },
  { id: 'b2', category: Category.BURGERS, name: 'Beef/Chicken with Cheese', price: 270, description: 'Classic patty with melted cheese', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=1000', isPopular: true },
  { id: 'b3', category: Category.BURGERS, name: 'Beef/Chicken Smoky BBQ Cheese', price: 295, description: 'BBQ sauce cooked beef/chicken patty with cheese', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&q=80&w=1000' },
  { id: 'b4', category: Category.BURGERS, name: 'Beef/Chicken Cheese Blast', price: 425, description: '2x melted cheese inside & double sliced beef/chicken patty', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=1000' },

  // Smashers (Using high quality images)
  { id: 's1', category: Category.SMASHERS, name: 'Truffle Smasher', price: 395, description: '120gm aged beef patty, truffle sauce, pickles, sautéed onions', image: 'https://images.unsplash.com/photo-1550317144-653247335d8d?auto=format&fit=crop&q=80&w=1000', isPopular: true },
  { id: 's2', category: Category.SMASHERS, name: 'Shiitake Mushroom Smasher', price: 495, description: '120gm aged beef patty, shiitake mushrooms, cheese', image: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=1000' },

  // Sides
  { id: 'side1', category: Category.SIDES, name: 'Potato Wedges', price: 175, description: 'Crispy seasoned potato wedges', image: 'https://images.unsplash.com/photo-1630384066251-4177d0132935?auto=format&fit=crop&q=80&w=1000' },
  { id: 'side2', category: Category.SIDES, name: 'Classic Fries', price: 150, description: 'Golden crispy french fries', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=1000' },

  // Desserts & Beverages
  { id: 'd1', category: Category.DESSERTS, name: 'Tira-miss-u', price: 220, description: 'Italian dessert made with cookies, cheese & coffee cream', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=1000' },
  { id: 'bev1', category: Category.BEVERAGES, name: 'Mint Mojito', price: 99, description: 'Refreshing mint and lime chiller', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=1000' },
];
