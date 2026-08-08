export interface Door {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  characteristics: string[];
  basePrice: number | null;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  source: string;
}

export interface LeadPayload {
  name: string;
  phone: string;
  source: string;
  comment?: string;
}
