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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      calificaciones: {
        Row: {
          comentario: string | null
          comprador_id: string
          creado_en: string
          id: string
          orden_id: string
          producto_id: string
          puntuacion: number
          vendedor_id: string
        }
        Insert: {
          comentario?: string | null
          comprador_id: string
          creado_en?: string
          id?: string
          orden_id: string
          producto_id: string
          puntuacion: number
          vendedor_id: string
        }
        Update: {
          comentario?: string | null
          comprador_id?: string
          creado_en?: string
          id?: string
          orden_id?: string
          producto_id?: string
          puntuacion?: number
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calificaciones_comprador_id_fkey"
            columns: ["comprador_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calificaciones_orden_id_fkey"
            columns: ["orden_id"]
            isOneToOne: false
            referencedRelation: "ordenes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calificaciones_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calificaciones_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      carrito: {
        Row: {
          cantidad: number | null
          comprador_id: string
          id: string
          producto_id: string
        }
        Insert: {
          cantidad?: number | null
          comprador_id: string
          id?: string
          producto_id: string
        }
        Update: {
          cantidad?: number | null
          comprador_id?: string
          id?: string
          producto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "carrito_comprador_id_fkey"
            columns: ["comprador_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "carrito_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
        ]
      }
      conversaciones: {
        Row: {
          comprador_id: string
          creado_en: string | null
          id: string
          vendedor_id: string
        }
        Insert: {
          comprador_id: string
          creado_en?: string | null
          id?: string
          vendedor_id: string
        }
        Update: {
          comprador_id?: string
          creado_en?: string | null
          id?: string
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversaciones_comprador_id_fkey"
            columns: ["comprador_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversaciones_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      favoritos: {
        Row: {
          comprador_id: string
          creado_en: string
          id: string
          producto_id: string
        }
        Insert: {
          comprador_id: string
          creado_en?: string
          id?: string
          producto_id: string
        }
        Update: {
          comprador_id?: string
          creado_en?: string
          id?: string
          producto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favoritos_comprador_id_fkey"
            columns: ["comprador_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "favoritos_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
        ]
      }
      imagenes_producto: {
        Row: {
          id: string
          orden: number | null
          producto_id: string
          url: string
        }
        Insert: {
          id?: string
          orden?: number | null
          producto_id: string
          url: string
        }
        Update: {
          id?: string
          orden?: number | null
          producto_id?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "imagenes_producto_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
        ]
      }
      items_orden: {
        Row: {
          cantidad: number
          id: string
          orden_id: string
          precio_unit: number
          producto_id: string
        }
        Insert: {
          cantidad: number
          id?: string
          orden_id: string
          precio_unit: number
          producto_id: string
        }
        Update: {
          cantidad?: number
          id?: string
          orden_id?: string
          precio_unit?: number
          producto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "items_orden_orden_id_fkey"
            columns: ["orden_id"]
            isOneToOne: false
            referencedRelation: "ordenes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "items_orden_producto_id_fkey"
            columns: ["producto_id"]
            isOneToOne: false
            referencedRelation: "productos"
            referencedColumns: ["id"]
          },
        ]
      }
      mensajes: {
        Row: {
          contenido: string
          conversacion_id: string
          enviado_en: string | null
          id: string
          leido: boolean | null
          remitente_id: string
        }
        Insert: {
          contenido: string
          conversacion_id: string
          enviado_en?: string | null
          id?: string
          leido?: boolean | null
          remitente_id: string
        }
        Update: {
          contenido?: string
          conversacion_id?: string
          enviado_en?: string | null
          id?: string
          leido?: boolean | null
          remitente_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mensajes_conversacion_id_fkey"
            columns: ["conversacion_id"]
            isOneToOne: false
            referencedRelation: "conversaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensajes_remitente_id_fkey"
            columns: ["remitente_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      ordenes: {
        Row: {
          comprador_id: string
          creado_en: string | null
          estado: string | null
          id: string
          punto_entrega: string | null
          total: number
        }
        Insert: {
          comprador_id: string
          creado_en?: string | null
          estado?: string | null
          id?: string
          punto_entrega?: string | null
          total: number
        }
        Update: {
          comprador_id?: string
          creado_en?: string | null
          estado?: string | null
          id?: string
          punto_entrega?: string | null
          total?: number
        }
        Relationships: [
          {
            foreignKeyName: "ordenes_comprador_id_fkey"
            columns: ["comprador_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      perfiles: {
        Row: {
          avatar_url: string | null
          creado_en: string | null
          expo_push_token: string | null
          id: string
          matricula: string | null
          nombre: string
          rol: string
        }
        Insert: {
          avatar_url?: string | null
          creado_en?: string | null
          expo_push_token?: string | null
          id: string
          matricula?: string | null
          nombre: string
          rol: string
        }
        Update: {
          avatar_url?: string | null
          creado_en?: string | null
          expo_push_token?: string | null
          id?: string
          matricula?: string | null
          nombre?: string
          rol?: string
        }
        Relationships: []
      }
      productos: {
        Row: {
          activo: boolean | null
          categoria: string | null
          creado_en: string | null
          descripcion: string | null
          fecha_limite_entrega: string | null
          id: string
          nombre: string
          precio: number
          stock: number | null
          vendedor_id: string
        }
        Insert: {
          activo?: boolean | null
          categoria?: string | null
          creado_en?: string | null
          descripcion?: string | null
          fecha_limite_entrega?: string | null
          id?: string
          nombre: string
          precio: number
          stock?: number | null
          vendedor_id: string
        }
        Update: {
          activo?: boolean | null
          categoria?: string | null
          creado_en?: string | null
          descripcion?: string | null
          fecha_limite_entrega?: string | null
          id?: string
          nombre?: string
          precio?: number
          stock?: number | null
          vendedor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "productos_vendedor_id_fkey"
            columns: ["vendedor_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reportes: {
        Row: {
          creado_en: string
          id: string
          motivo: string
          referencia_id: string
          reporter_id: string
          revisado: boolean
          tipo: string
        }
        Insert: {
          creado_en?: string
          id?: string
          motivo: string
          referencia_id: string
          reporter_id: string
          revisado?: boolean
          tipo: string
        }
        Update: {
          creado_en?: string
          id?: string
          motivo?: string
          referencia_id?: string
          reporter_id?: string
          revisado?: boolean
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "reportes_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      es_admin: { Args: never; Returns: boolean }
      es_comprador_de_orden: { Args: { p_orden_id: string }; Returns: boolean }
      vendedor_tiene_items_en_orden: {
        Args: { p_orden_id: string }
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
