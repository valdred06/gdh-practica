'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreateEventoDto } from '@/types/evento';

interface CrearEventoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCrear: (evento: CreateEventoDto) => Promise<void>;
}

export function CrearEventoModal({ open, onOpenChange, onCrear }: CrearEventoModalProps) {
  const [form, setForm] = useState<Partial<CreateEventoDto>>({
    titulo: '',
    descripcion: '',
    fecha: '',
    ubicacion: '',
    precio: 0,
    publicado: false,
    organizador_id: 1,
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload: CreateEventoDto = {
        titulo: form.titulo || '',
        descripcion: form.descripcion || '',
        fecha: new Date(form.fecha || '').toISOString(),
        ubicacion: form.ubicacion || '',
        precio: typeof form.precio === 'string' ? parseFloat(form.precio) : (form.precio || 0),
        publicado: form.publicado ?? false,
        organizador_id: 1,
      };
      await onCrear(payload);
      setForm({ titulo: '', descripcion: '', fecha: '', ubicacion: '', precio: 0, publicado: false });
      onOpenChange(false);
    } catch (error) {
      alert('Error al crear el evento');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crear nuevo evento</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="titulo">Título *</Label>
            <Input
              id="titulo"
              required
              value={form.titulo || ''}
              onChange={(e) => setForm({ ...form, titulo: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="descripcion">Descripción</Label>
            <Input
              id="descripcion"
              value={form.descripcion || ''}
              onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="fecha">Fecha *</Label>
            <Input
              id="fecha"
              type="datetime-local"
              required
              value={form.fecha || ''}
              onChange={(e) => setForm({ ...form, fecha: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="ubicacion">Ubicación *</Label>
            <Input
              id="ubicacion"
              required
              value={form.ubicacion || ''}
              onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
            />
          </div>
          <div>
            <Label htmlFor="precio">Precio</Label>
            <Input
              id="precio"
              type="number"
              step="0.01"
              value={form.precio || ''}
              onChange={(e) => setForm({ ...form, precio: parseFloat(e.target.value) || 0 })}
            />
          </div>
          <div className="flex items-center space-x-2">
            <input
              id="publicado"
              type="checkbox"
              checked={form.publicado || false}
              onChange={(e) => setForm({ ...form, publicado: e.target.checked })}
              className="h-4 w-4"
            />
            <Label htmlFor="publicado">Publicado</Label>
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Creando...' : 'Crear'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}