'use client';

import { useEffect, useState } from 'react';
import { EventoResponseDto } from '@/types/evento';
import { fetchEventos, createEvento } from '@/lib/api';
import { EventoCard } from '@/components/EventoCard';
import { Buscador } from '@/components/Buscador';
import { CrearEventoModal } from '@/components/CrearEventoModal';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [eventos, setEventos] = useState<EventoResponseDto[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const loadEventos = async (query?: string) => {
    setLoading(true);
    try {
      const data = await fetchEventos(query);
      setEventos(data);
    } catch (error) {
      alert('Error al cargar eventos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEventos();
  }, []);

  const handleSearch = (value: string) => {
    setSearch(value);
    loadEventos(value);
  };

  const handleCrear = async (nuevoEvento: any) => {
    await createEvento(nuevoEvento);
    loadEventos(search);
  };

  return (
    <main className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Eventos GDH</h1>
        <div className="flex gap-4 items-center">
          <Buscador value={search} onChange={handleSearch} />
          <Button onClick={() => setModalOpen(true)}>Crear evento</Button>
        </div>
      </div>

      {loading ? (
        <p>Cargando eventos...</p>
      ) : eventos.length === 0 ? (
        <p className="text-gray-500">No hay eventos. ¡Crea uno!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {eventos.map((evento) => (
            <EventoCard key={evento.id} evento={evento} />
          ))}
        </div>
      )}

      <CrearEventoModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onCrear={handleCrear}
      />
    </main>
  );
}