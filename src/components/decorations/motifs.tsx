import type { MotifId } from '../../config/monthThemes';

type Props = {
  motif: MotifId;
  className?: string;
};

export function MotifCluster({ motif, className = '' }: Props) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {motif === 'snow' && <Snow />}
      {motif === 'hearts' && <Hearts />}
      {motif === 'flowers' && <Flowers />}
      {motif === 'blossoms' && <Blossoms />}
      {motif === 'strawberry' && <Strawberry />}
      {motif === 'beach' && <Beach />}
      {motif === 'sunflower' && <Sunflower />}
      {motif === 'clouds' && <Clouds />}
      {motif === 'autumn' && <Autumn />}
      {motif === 'pumpkin' && <Pumpkin />}
      {motif === 'rain' && <Rain />}
      {motif === 'christmas' && <Christmas />}
    </div>
  );
}

function Snow() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 200 120">
      <circle cx="30" cy="28" r="3" fill="#fff" />
      <circle cx="70" cy="18" r="2" fill="#fff" />
      <circle cx="120" cy="30" r="2.5" fill="#fff" />
      <circle cx="160" cy="22" r="3" fill="#fff" />
      <circle cx="50" cy="55" r="2" fill="#fff" />
      <circle cx="150" cy="60" r="2.5" fill="#fff" />
      <path d="M20 100 Q50 85 80 100 T140 100 T200 95" fill="none" stroke="#fff" strokeWidth="6" opacity="0.5" />
    </svg>
  );
}

function Hearts() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 200 120">
      <path d="M40 40 C40 30 55 28 55 40 C55 28 70 30 70 40 C70 52 55 62 55 62 C55 62 40 52 40 40Z" fill="#F2B8CB" />
      <path d="M130 28 C130 20 140 18 140 28 C140 18 150 20 150 28 C150 38 140 46 140 46 C140 46 130 38 130 28Z" fill="#E8A0B8" />
      <path d="M90 70 C90 64 98 62 98 70 C98 62 106 64 106 70 C106 78 98 84 98 84 C98 84 90 78 90 70Z" fill="#F9D0DC" />
    </svg>
  );
}

function Flowers() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-65" viewBox="0 0 200 120">
      {[40, 100, 160].map((x) => (
        <g key={x} transform={`translate(${x} 70)`}>
          <circle r="8" fill="#C8E0B8" />
          <circle cx="-8" r="6" fill="#B8D4A8" />
          <circle cx="8" r="6" fill="#B8D4A8" />
          <circle cy="-8" r="6" fill="#DCECCE" />
          <circle cy="8" r="6" fill="#DCECCE" />
          <circle r="3.5" fill="#F5DC80" />
        </g>
      ))}
    </svg>
  );
}

function Blossoms() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 200 120">
      <path d="M20 100 C50 40 90 50 110 20" fill="none" stroke="#D88AA8" strokeWidth="2" />
      {[
        [50, 55],
        [80, 40],
        [105, 28],
        [140, 50],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="5" fill="#F5C4D6" />
          <circle cx="-5" r="4" fill="#FAD8E4" />
          <circle cx="5" r="4" fill="#FAD8E4" />
          <circle r="2" fill="#F0B0C8" />
        </g>
      ))}
    </svg>
  );
}

function Strawberry() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-65" viewBox="0 0 200 120">
      <path d="M40 70 C40 50 60 45 60 70 C60 90 40 95 40 70Z" fill="#F08090" />
      <path d="M48 48 L60 42 L70 50 L55 55Z" fill="#88C070" />
      <circle cx="140" cy="55" r="14" fill="#F4A0AC" />
      <circle cx="134" cy="50" r="1.5" fill="#fff" />
      <circle cx="146" cy="58" r="1.5" fill="#fff" />
      <path d="M130 44 L140 36 L150 44" fill="#88C070" />
    </svg>
  );
}

function Beach() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-65" viewBox="0 0 200 120">
      <path d="M0 80 Q50 60 100 80 T200 75 L200 120 L0 120Z" fill="#F6E2C0" />
      <path d="M0 70 Q60 55 120 72 T200 68" fill="none" stroke="#7EC8D8" strokeWidth="8" opacity="0.5" />
      <circle cx="160" cy="30" r="14" fill="#F5DC80" />
    </svg>
  );
}

function Sunflower() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 200 120">
      {[50, 120].map((x) => (
        <g key={x} transform={`translate(${x} 55)`}>
          {[0, 45, 90, 135].map((deg) => (
            <ellipse
              key={deg}
              rx="6"
              ry="12"
              fill="#F0D060"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r="7" fill="#8B5A2B" />
        </g>
      ))}
    </svg>
  );
}

function Clouds() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 200 120">
      <g fill="#fff">
        <ellipse cx="50" cy="40" rx="22" ry="12" />
        <ellipse cx="68" cy="40" rx="14" ry="10" />
        <ellipse cx="34" cy="42" rx="12" ry="8" />
        <ellipse cx="140" cy="55" rx="26" ry="14" />
        <ellipse cx="160" cy="55" rx="16" ry="11" />
        <ellipse cx="120" cy="58" rx="14" ry="9" />
      </g>
    </svg>
  );
}

function Autumn() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-65" viewBox="0 0 200 120">
      {[
        [40, 40, '#E8A878'],
        [90, 30, '#D08858'],
        [150, 45, '#F0C098'],
        [70, 70, '#C87040'],
      ].map(([x, y, fill], i) => (
        <path
          key={i}
          d={`M${x} ${y} C${Number(x) - 8} ${Number(y) + 10} ${Number(x) + 8} ${Number(y) + 10} ${x} ${Number(y) + 18} C${Number(x) + 10} ${Number(y) + 6} ${Number(x) + 8} ${Number(y) - 4} ${x} ${y}Z`}
          fill={String(fill)}
        />
      ))}
    </svg>
  );
}

function Pumpkin() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 200 120">
      <ellipse cx="70" cy="70" rx="22" ry="18" fill="#E89060" />
      <ellipse cx="58" cy="70" rx="12" ry="16" fill="#F0A878" />
      <ellipse cx="82" cy="70" rx="12" ry="16" fill="#F0A878" />
      <rect x="66" y="48" width="6" height="12" rx="2" fill="#6B8F4E" />
      <circle cx="150" cy="40" r="10" fill="#F5DC80" opacity="0.8" />
    </svg>
  );
}

function Rain() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 200 120">
      <ellipse cx="80" cy="35" rx="28" ry="14" fill="#C4D4E4" />
      <ellipse cx="100" cy="35" rx="18" ry="12" fill="#A8BCD4" />
      {[45, 65, 85, 105, 125].map((x) => (
        <line key={x} x1={x} y1="55" x2={x - 4} y2="75" stroke="#90A8C8" strokeWidth="2" strokeLinecap="round" />
      ))}
    </svg>
  );
}

function Christmas() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 200 120">
      <path d="M50 90 L70 40 L90 90Z" fill="#88C898" />
      <path d="M58 70 L70 48 L82 70Z" fill="#A8D8B4" />
      <rect x="66" y="90" width="8" height="10" fill="#8B5A2B" />
      <circle cx="70" cy="38" r="4" fill="#F5DC80" />
      <circle cx="140" cy="40" r="3" fill="#E07080" />
      <circle cx="155" cy="55" r="2.5" fill="#F5DC80" />
      <circle cx="130" cy="60" r="2.5" fill="#A8D4F0" />
    </svg>
  );
}
