
// Types pour les nouvelles tables Supabase

export type ProductCategory = {
  id: string;
  name: string;
  description: string | null;
  is_pharmacy: boolean;
  created_at: string;
}

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category_id: string;
  stock: number;
  is_prescription_required: boolean;
  is_pharmacy: boolean;
  created_at: string;
  updated_at: string;
}

export type PharmacistAdvice = {
  id: string;
  user_id: string | null;
  question: string;
  answer: string | null;
  status: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}

export type Pharmacist = {
  id: string;
  user_id: string;
  name: string;
  qualification: string;
  speciality: string | null;
  image_url: string | null;
  contact_email: string | null;
  created_at: string;
}

export type MedicationCategory = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export type Medication = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category_id: string;
  is_prescription_required: boolean;
  stock: number;
  created_at: string;
  updated_at: string;
}

export type CosmeticCategory = {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
}

export type Cosmetic = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image_url: string | null;
  category_id: string;
  brand: string | null;
  stock: number;
  created_at: string;
  updated_at: string;
}
