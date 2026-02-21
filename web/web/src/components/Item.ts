export interface Item {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
  description?: string;
}

export interface CartItem extends Item {
  cartQuantity: number;
}