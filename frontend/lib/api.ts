import { EventoResponseDto, CreateEventoDto } from '@/types/evento';

const API_URL = 'http://localhost:3000/eventos';

export async function fetchEventos(search?: string): Promise<EventoResponseDto[]> {
  const url = search ? `${API_URL}?search=${encodeURIComponent(search)}` : API_URL;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Error al obtener eventos');
  return res.json();
}

export async function createEvento(data: CreateEventoDto): Promise<EventoResponseDto> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Error al crear evento');
  return res.json();
}