
export interface Customizations {
  spiceLevel: string;
  sauceAmount: string;
  bunType: string;
  specialInstructions?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  isPopular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
  customizations?: Customizations;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export enum Category {
  BURGERS = 'Burgers',
  SMASHERS = 'Smashers',
  CHICKEN_FRY = 'Chicken Fry',
  RICE_BOWLS = 'Rice Bowls',
  SIDES = 'Sides',
  DESSERTS = 'Desserts',
  BEVERAGES = 'Beverages',
  COMBOS = 'Combos'
}
