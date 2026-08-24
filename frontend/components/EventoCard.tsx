import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EventoResponseDto } from '@/types/evento';

interface EventoCardProps {
  evento: EventoResponseDto;
}

export function EventoCard({ evento }: EventoCardProps) {
  const fecha = new Date(evento.fecha).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const precio = typeof evento.precio === 'string' ? parseFloat(evento.precio) : evento.precio;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{evento.titulo}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-gray-600">{evento.descripcion}</p>
        <p className="text-sm"><span className="font-semibold">Fecha:</span> {fecha}</p>
        <p className="text-sm"><span className="font-semibold">Ubicación:</span> {evento.ubicacion}</p>
        <p className="text-sm"><span className="font-semibold">Precio:</span> ${precio.toFixed(2)}</p>
        <p className="text-xs text-gray-500">{evento.publicado ? 'Publicado' : 'Borrador'}</p>
      </CardContent>
    </Card>
  );
}