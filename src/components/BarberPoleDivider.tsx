interface BarberPoleDividerProps {
  className?: string;
  heightClass?: string;
}

/**
 * Faixa decorativa sutil e animada no estilo Barber Pole
 * (listras diagonais em vermelho #DC2626, branco #F8FAFC e azul #1E3A8A).
 */
export function BarberPoleDivider({
  className = '',
  heightClass = 'h-[4px]',
}: BarberPoleDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden bg-[#0A0A0C] ${heightClass} ${className}`}
    >
      <div className="barber-pole-track opacity-90" />
    </div>
  );
}
