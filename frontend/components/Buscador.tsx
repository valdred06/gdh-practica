import { Input } from '@/components/ui/input';

interface BuscadorProps {
  value: string;
  onChange: (value: string) => void;
}

export function Buscador({ value, onChange }: BuscadorProps) {
  return (
    <Input
      type="text"
      placeholder="Buscar eventos por título..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-64"
    />
  );
}