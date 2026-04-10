// ─── Supabase Database Types ──────────────────────────────────────────────────
// Run `npm run db:types` to regenerate from your live Supabase schema.
// Hand-authored here to match the SQL migration below.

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
      products: {
        Row: {
          id: number
          title: string
          description: string
          price: number
          discount_percentage: number
          rating: number
          stock: number
          brand: string
          category: string
          thumbnail: string
          images: string[]
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['products']['Insert']>
      }
      cart_items: {
        Row: {
          id: string
          user_id: string
          product_id: number
          quantity: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['cart_items']['Row'], 'id' | 'created_at'>
        Update: Partial<Pick<Database['public']['Tables']['cart_items']['Row'], 'quantity'>>
      }
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at'>
        Update: Partial<Pick<Database['public']['Tables']['profiles']['Row'], 'full_name' | 'avatar_url'>>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
  }
}

// ─── Convenience row types ────────────────────────────────────────────────────
export type ProductRow = Database['public']['Tables']['products']['Row']
export type CartItemRow = Database['public']['Tables']['cart_items']['Row']
export type ProfileRow = Database['public']['Tables']['profiles']['Row']
