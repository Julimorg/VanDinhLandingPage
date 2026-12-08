export interface ContactInfo {
  phone: string;
  phoneRaw: string;
  zalo: string;
  email: string;
  address: string;
  hours: string;
  facebook: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: 'quality' | 'price' | 'delivery' | 'advice' | 'stock' | 'color';
}

export interface Step {
  title: string;
  description: string;
}
