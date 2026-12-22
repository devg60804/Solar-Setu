import React from 'react';

type LogoVariant = 'emblem' | 'lockup' | 'mono';

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  'aria-label'?: string;
}

const Logo: React.FC<LogoProps> = ({
  variant = 'emblem',
  className = '',
  'aria-label': ariaLabel,
}) => {
  const baseClasses = `inline-block ${className}`;

  // Circular emblem with starburst and horizon
  const Emblem = () => (
    <svg
      viewBox="0 0 120 120"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-label={ariaLabel || 'Surya Setu'}
      role="img"
    >
      {/* Thin teal ring */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="3"
      />

      {/* Half-sun starburst - 11 rays from r=22 to r=36 */}
      <g stroke="var(--ochre)" strokeWidth="3" strokeLinecap="round">
        {[...Array(11)].map((_, i) => {
          const angle = (i * 16 - 80) * (Math.PI / 180);
          const x1 = 60 + 22 * Math.cos(Math.PI - angle);
          const y1 = 50 + 22 * Math.sin(Math.PI - angle);
          const x2 = 60 + 36 * Math.cos(Math.PI - angle);
          const y2 = 50 + 36 * Math.sin(Math.PI - angle);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>

      {/* Half-disc sun at center */}
      <circle
        cx="60"
        cy="72"
        r="15"
        fill="var(--ochre)"
      />

      {/* Curved horizon line */}
      <path
        d="M12 80 Q60 60 108 80"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="3"
      />

      {/* Filled teal hill below curve (clipped to ring) */}
      <clipPath id="hill-clip">
        <circle cx="60" cy="60" r="56" />
      </clipPath>
      <path
        d="M12 80 Q60 100 108 80 L108 120 L12 120 Z"
        fill="var(--teal)"
        clipPath="url(#hill-clip)"
      />
    </svg>
  );

  // Lockup: emblem + wordmark
  const Lockup = () => (
    <span className="flex items-center gap-2">
      <Emblem />
      <span className="font-heading font-bold text-2xl leading-none">
        <span className="tracking-wider">S</span>U<span className="tracking-wider">R</span>Y
        <span className="tracking-wider">A</span>&nbsp;
        <span className="tracking-wider">S</span>E<span className="tracking-wider">T</span>U
      </span>
    </span>
  );

  // Mono: black/white version for dark backgrounds
  const Mono = () => (
    <svg
      viewBox="0 0 120 120"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-label={ariaLabel || 'Surya Setu'}
      role="img"
      fill="currentColor"
    >
      <circle cx="60" cy="60" r="56" fill="none" strokeWidth="3" />
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        {[...Array(11)].map((_, i) => {
          const angle = (i * 16 - 80) * (Math.PI / 180);
          return (
            <line
              key={i}
              x1={60 + 22 * Math.cos(Math.PI - angle)}
              y1={50 + 22 * Math.sin(Math.PI - angle)}
              x2={60 + 36 * Math.cos(Math.PI - angle)}
              y2={50 + 36 * Math.sin(Math.PI - angle)}
            />
          );
        })}
      </g>
      <circle cx="60" cy="72" r="15" />
      <path d="M12 80 Q60 60 108 80" fill="none" strokeWidth="3" />
      <path d="M12 80 Q60 100 108 80 L108 120 L12 120 Z" />
    </svg>
  );

  switch (variant) {
    case 'lockup':
      return <div className={baseClasses}><Lockup /></div>;
    case 'mono':
      return <div className={baseClasses}><Mono /></div>;
    case 'emblem':
    default:
      return <div className={baseClasses}><Emblem /></div>;
  }
};

export { Logo };
export default Logo;