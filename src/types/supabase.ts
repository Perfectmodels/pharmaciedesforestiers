
export interface ProductCategory {
  id: string;
  name: string;
  description: string | null;
  is_pharmacy: boolean;
  image_url?: string | null;
  created_at: string;
}

export interface MedicationCategory {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export interface CosmeticCategory {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export interface Medication {
  id: string;
  name: string;
  description: string;
  price: number;
  requires_prescription: boolean;
  in_stock: boolean;
  category_id: string;
  image_url?: string | null;
  created_at: string;
}

export interface Cosmetic {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  in_stock: boolean;
  category_id: string;
  image_url?: string | null;
  created_at: string;
}

export interface Pharmacist {
  id: string;
  name: string;
  role: string;
  avatar_url?: string | null;
  bio: string;
  created_at: string;
}

export interface PharmacistAdvice {
  id: string;
  question: string;
  answer?: string | null;
  is_public: boolean;
  user_name: string;
  pharmacist_id?: string | null;
  created_at: string;
}
