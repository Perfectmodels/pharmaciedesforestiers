
// Types for our Supabase database schemas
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
  description: string | null;
  price: number;
  is_prescription_required: boolean; // Changed from requires_prescription to match DB schema
  stock: number;
  in_stock?: boolean; // Added for compatibility with existing code
  category_id: string;
  image_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Cosmetic {
  id: string;
  name: string;
  description: string | null;
  price: number;
  brand: string | null;
  stock: number;
  in_stock?: boolean; // Added for compatibility with existing code
  category_id: string;
  image_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Pharmacist {
  id: string;
  name: string;
  qualification: string; // Updated to match DB schema
  speciality?: string | null;
  contact_email?: string | null;
  image_url?: string | null; // Changed from avatar_url to match DB schema
  user_id?: string | null;
  created_at: string;
  bio?: string; // Kept for backward compatibility
  role?: string; // Kept for backward compatibility
}

export interface PharmacistAdvice {
  id: string;
  question: string;
  answer?: string | null;
  is_public: boolean;
  status: string;
  user_id?: string | null;
  created_at: string;
  updated_at: string;
  user_name?: string; // Added for compatibility with existing code
}
