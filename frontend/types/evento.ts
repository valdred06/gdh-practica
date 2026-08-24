export interface EventoResponseDto {
  id: number;
  titulo: string;
  descripcion?: string;
  fecha: string;
  ubicacion: string;
  precio: string | number;
  publicado: boolean;
  organizador_id: number;
  created_at: string;
  updated_at: string;
}

export interface CreateEventoDto {
  titulo: string;
  descripcion?: string;
  fecha: string;
  ubicacion: string;
  precio?: number;
  publicado?: boolean;
  organizador_id: number;
}