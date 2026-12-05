export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      account_transfers: {
        Row: {
          amount: number
          created_at: string
          from_account_id: string
          id: string
          note: string | null
          to_account_id: string
          transfer_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          from_account_id: string
          id?: string
          note?: string | null
          to_account_id: string
          transfer_date: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          from_account_id?: string
          id?: string
          note?: string | null
          to_account_id?: string
          transfer_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_transfers_from_account_id_fkey"
            columns: ["from_account_id"]
            isOneToOne: false
            referencedRelation: "financial_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "account_transfers_to_account_id_fkey"
            columns: ["to_account_id"]
            isOneToOne: false
            referencedRelation: "financial_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      bills: {
        Row: {
          account_name: string
          active: boolean
          amount: number
          anchor_date: string
          category: string
          category_icon: string
          created_at: string
          frequency: string
          icon: string
          id: string
          last_paid_date: string | null
          name: string
          remind_days_before: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_name?: string
          active?: boolean
          amount: number
          anchor_date: string
          category: string
          category_icon?: string
          created_at?: string
          frequency?: string
          icon?: string
          id?: string
          last_paid_date?: string | null
          name: string
          remind_days_before?: number
          user_id: string
        }
        Update: {
          account_name?: string
          active?: boolean
          amount?: number
          anchor_date?: string
          category?: string
          category_icon?: string
          created_at?: string
          frequency?: string
          icon?: string
          id?: string
          last_paid_date?: string | null
          name?: string
          remind_days_before?: number
          user_id?: string
        }
        Relationships: []
      }
      budgets: {
        Row: {
          budget_limit: number
          category: string
          category_icon: string
          created_at: string
          id: string
          period: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          budget_limit: number
          category: string
          category_icon?: string
          created_at?: string
          id?: string
          period?: string
          user_id: string
        }
        Update: {
          budget_limit?: number
          category?: string
          category_icon?: string
          created_at?: string
          id?: string
          period?: string
          user_id?: string
        }
        Relationships: []
      }
      financial_accounts: {
        Row: {
          created_at: string
          icon: string
          id: string
          kind: string
          name: string
          starting_balance: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id?: string
          kind?: string
          name: string
          starting_balance?: number
          user_id: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          kind?: string
          name?: string
          starting_balance?: number
          user_id?: string
        }
        Relationships: []
      }
      financial_goals: {
        Row: {
          color: string
          created_at: string
          deadline: string
          icon: string
          id: string
          name: string
          saved_amount: number
          target_amount: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          deadline: string
          icon?: string
          id?: string
          name: string
          saved_amount?: number
          target_amount: number
          user_id: string
        }
        Update: {
          color?: string
          created_at?: string
          deadline?: string
          icon?: string
          id?: string
          name?: string
          saved_amount?: number
          target_amount?: number
          user_id?: string
        }
        Relationships: []
      }
      goal_contributions: {
        Row: {
          amount: number
          contribution_date: string
          created_at: string
          goal_id: string
          id: string
          note: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          contribution_date: string
          created_at?: string
          goal_id: string
          id?: string
          note?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          contribution_date?: string
          created_at?: string
          goal_id?: string
          id?: string
          note?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "goal_contributions_goal_id_fkey"
            columns: ["goal_id"]
            isOneToOne: false
            referencedRelation: "financial_goals"
            referencedColumns: ["id"]
          },
        ]
      }
      loan_payments: {
        Row: {
          account_id: string | null
          amount: number
          created_at: string
          id: string
          loan_id: string
          note: string | null
          payment_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          amount: number
          created_at?: string
          id?: string
          loan_id: string
          note?: string | null
          payment_date: string
          user_id: string
        }
        Update: {
          account_id?: string | null
          amount?: number
          created_at?: string
          id?: string
          loan_id?: string
          note?: string | null
          payment_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "loan_payments_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "financial_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loan_payments_loan_id_fkey"
            columns: ["loan_id"]
            isOneToOne: false
            referencedRelation: "loans"
            referencedColumns: ["id"]
          },
        ]
      }
      loans: {
        Row: {
          account_id: string | null
          created_at: string
          direction: string
          due_date: string
          id: string
          installment_amount: number | null
          interest_rate: number
          label: string
          notes: string | null
          person: string
          principal: number
          settled_at: string | null
          start_date: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          created_at?: string
          direction: string
          due_date: string
          id?: string
          installment_amount?: number | null
          interest_rate?: number
          label?: string
          notes?: string | null
          person: string
          principal: number
          settled_at?: string | null
          start_date: string
          user_id: string
        }
        Update: {
          account_id?: string | null
          created_at?: string
          direction?: string
          due_date?: string
          id?: string
          installment_amount?: number | null
          interest_rate?: number
          label?: string
          notes?: string | null
          person?: string
          principal?: number
          settled_at?: string | null
          start_date?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "loans_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "financial_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          email: string | null
          id: string
          last_active: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string
          email?: string | null
          id: string
          last_active?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          email?: string | null
          id?: string
          last_active?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          account_id: string | null
          account_name: string
          amount: number
          category: string
          category_icon: string
          created_at: string
          description: string
          id: string
          is_recurring: boolean
          notes: string | null
          recurring_interval: string | null
          tags: string[] | null
          tx_date: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_id?: string | null
          account_name?: string
          amount: number
          category: string
          category_icon?: string
          created_at?: string
          description?: string
          id?: string
          is_recurring?: boolean
          notes?: string | null
          recurring_interval?: string | null
          tags?: string[] | null
          tx_date: string
          type: string
          user_id: string
        }
        Update: {
          account_id?: string | null
          account_name?: string
          amount?: number
          category?: string
          category_icon?: string
          created_at?: string
          description?: string
          id?: string
          is_recurring?: boolean
          notes?: string | null
          recurring_interval?: string | null
          tags?: string[] | null
          tx_date?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "financial_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_activity: {
        Row: {
          action: string
          created_at: string
          id: string
          metadata: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      user_notifications: {
        Row: {
          category: string
          created_at: string
          dedupe_key: string | null
          id: string
          is_read: boolean
          link: string | null
          message: string
          priority: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          dedupe_key?: string | null
          id?: string
          is_read?: boolean
          link?: string | null
          message: string
          priority?: string
          title: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          dedupe_key?: string | null
          id?: string
          is_read?: boolean
          link?: string | null
          message?: string
          priority?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
