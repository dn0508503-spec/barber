import { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Snowfall() {
  const { snowEnabled } = useTheme();

  const flakes = useMemo(() => {
    return Array.from({ length: 34 }, (_, i) => ({
      id: i,
      left: `${(i * 29) % 100}%`,
      size: 3 + (i % 5) * 1.4,
      duration: 9 + (i % 7) * 2.1,
      delay: -(i * 0.7),
      opacity: 0.28 + (i % 4) * 0.16,
      drift: ((i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 8)),
    }));
  }, []);

  if (!snowEnabled) return null;

  return (
    <div className="snowfall-layer" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            '--snow-drift': `${flake.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
