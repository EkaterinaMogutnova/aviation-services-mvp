export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
}

export interface SelectedService extends Service {
  quantity: number;
}

export interface OrderSummary {
  selectedServices: SelectedService[];
  totalPrice: number;
}
