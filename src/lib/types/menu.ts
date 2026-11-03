export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  available: boolean;
  badge?: string;
}

export interface MenuCategory {
  categoryId: string;
  name: string;
  items: MenuItem[];
}

export interface CardapifyMenu {
  tenantId: string;
  restaurantName: string;
  currency: string;
  categories: MenuCategory[];
}
