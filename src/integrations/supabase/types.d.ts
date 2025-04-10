
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      product_categories: {
        Row: {
          id: string
          name: string
          description: string | null
          is_pharmacy: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          is_pharmacy?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          is_pharmacy?: boolean
          created_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number
          image_url: string | null
          category_id: string
          stock: number
          is_prescription_required: boolean
          is_pharmacy: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          price: number
          image_url?: string | null
          category_id: string
          stock?: number
          is_prescription_required?: boolean
          is_pharmacy?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          price?: number
          image_url?: string | null
          category_id?: string
          stock?: number
          is_prescription_required?: boolean
          is_pharmacy?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          }
        ]
      }
      pharmacist_advices: {
        Row: {
          id: string
          user_id: string | null
          question: string
          answer: string | null
          status: string
          is_public: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          question: string
          answer?: string | null
          status?: string
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          question?: string
          answer?: string | null
          status?: string
          is_public?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pharmacist_advices_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      pharmacists: {
        Row: {
          id: string
          user_id: string
          name: string
          qualification: string
          speciality: string | null
          image_url: string | null
          contact_email: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          qualification: string
          speciality?: string | null
          image_url?: string | null
          contact_email?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          qualification?: string
          speciality?: string | null
          image_url?: string | null
          contact_email?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pharmacists_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
