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

type DoorDecorProps = {
  motif: MotifId;
  skipped?: boolean;
  locked?: boolean;
};

/**
 * Miniature fairy-tale decorations scaled to DoorSvg's 80×100 coordinate space.
 * Placed around the arched frame shoulders and doorstep so the day badge,
 * door handle, and lock indicator remain clear across all statuses.
 */
export function DoorThemeDecor({ motif, skipped = false, locked = false }: DoorDecorProps) {
  const filter = skipped ? 'saturate(0.18) opacity(0.5)' : locked ? 'opacity(0.72)' : undefined;

  return (
    <g aria-hidden="true" style={filter ? { filter } : undefined}>
      {motif === 'snow' && <DoorSnow />}
      {motif === 'hearts' && <DoorHearts />}
      {motif === 'flowers' && <DoorFlowers />}
      {motif === 'blossoms' && <DoorBlossoms />}
      {motif === 'strawberry' && <DoorStrawberry />}
      {motif === 'beach' && <DoorBeach />}
      {motif === 'sunflower' && <DoorSunflower />}
      {motif === 'clouds' && <DoorClouds />}
      {motif === 'autumn' && <DoorAutumn />}
      {motif === 'pumpkin' && <DoorPumpkin />}
      {motif === 'rain' && <DoorRain />}
      {motif === 'christmas' && <DoorChristmas />}
    </g>
  );
}

function MiniSparkle({ x, y, r = 3, fill = '#FFFFFF' }: { x: number; y: number; r?: number; fill?: string }) {
  const i = r * 0.28;
  return (
    <path
      d={`M${x} ${y - r} C${x + i} ${y - i} ${x + i} ${y - i} ${x + r} ${y} C${x + i} ${y + i} ${x + i} ${y + i} ${x} ${y + r} C${x - i} ${y + i} ${x - i} ${y + i} ${x - r} ${y} C${x - i} ${y - i} ${x - i} ${y - i} ${x} ${y - r}Z`}
      fill={fill}
    />
  );
}

function MiniSnowflake({ x, y, r = 4.5, stroke = '#FFFFFF' }: { x: number; y: number; r?: number; stroke?: string }) {
  const d = r * 0.7;
  return (
    <g stroke={stroke} strokeWidth="1.2" strokeLinecap="round" opacity="0.95">
      <line x1={x} y1={y - r} x2={x} y2={y + r} />
      <line x1={x - r} y1={y} x2={x + r} y2={y} />
      <line x1={x - d} y1={y - d} x2={x + d} y2={y + d} />
      <line x1={x + d} y1={y - d} x2={x - d} y2={y + d} />
      <circle cx={x} cy={y} r="1.2" fill="#E8F6FF" stroke="none" />
    </g>
  );
}

function MiniHeart({ x, y, s = 1, fill = '#F094B0' }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 1.4 C0 -1.6 -3.8 -1.8 -3.8 1 C-3.8 3.2 -1 4.6 0 5.6 C1 4.6 3.8 3.2 3.8 1 C3.8 -1.8 0 -1.6 0 1.4Z"
      fill={fill}
    />
  );
}

function MiniBlossom({
  x,
  y,
  r = 2.6,
  petal = '#F8C6D8',
  center = '#F8E090',
}: {
  x: number;
  y: number;
  r?: number;
  petal?: string;
  center?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy={-r}
          rx={r * 0.72}
          ry={r * 0.92}
          fill={petal}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle r={r * 0.56} fill={center} />
    </g>
  );
}

function DoorSnow() {
  return (
    <>
      {/* soft snow caps on arch shoulders */}
      <path
        d="M12 31 C13 24 19 21 25 23 C22 26 17 29 14 33Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
      <path
        d="M68 31 C67 24 61 21 55 23 C58 26 63 29 66 33Z"
        fill="#FFFFFF"
        opacity="0.92"
      />
      {/* snowflakes */}
      <MiniSnowflake x={13.5} y={25} r={4.2} stroke="#FFFFFF" />
      <MiniSnowflake x={66.5} y={27} r={3.8} stroke="#FFFFFF" />
      <MiniSnowflake x={12} y={56} r={3} stroke="#D6EEFC" />
      {/* frost sparkles */}
      <MiniSparkle x={68} y={48} r={2.8} fill="#FFFFFF" />
      <circle cx={63} cy={17} r={1.4} fill="#FFFFFF" />
      <circle cx={18} cy={17} r={1.2} fill="#FFFFFF" />
      {/* tiny snow drift on doorstep corners */}
      <ellipse cx="16" cy="86" rx="7" ry="2.8" fill="#FFFFFF" opacity="0.9" />
      <ellipse cx="64" cy="86" rx="6.5" ry="2.6" fill="#FFFFFF" opacity="0.88" />
    </>
  );
}

function DoorHearts() {
  return (
    <>
      {/* dainty rose vine tendrils */}
      <path d="M13 39 Q12 29 20 22" fill="none" stroke="#9EC496" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M67 39 Q68 29 60 22" fill="none" stroke="#9EC496" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="12.5" cy="35" rx="2.4" ry="1.4" transform="rotate(-35 12.5 35)" fill="#A8CE9E" />
      <ellipse cx="67.5" cy="35" rx="2.4" ry="1.4" transform="rotate(35 67.5 35)" fill="#A8CE9E" />
      {/* hearts */}
      <MiniHeart x={14} y={23} s={1.15} fill="#EB8EAA" />
      <MiniHeart x={66} y={23} s={1.1} fill="#F2A4BC" />
      <MiniHeart x={22} y={17} s={0.72} fill="#F7C2D2" />
      <MiniHeart x={58} y={17} s={0.72} fill="#F7C2D2" />
      {/* tiny floral accents at base */}
      <MiniBlossom x={14.5} y={82.5} r={2.2} petal="#FAD4E0" center="#E484A2" />
      <MiniHeart x={65.5} y={80} s={0.95} fill="#F094B0" />
      <MiniSparkle x={68} y={48} r={2.2} fill="#FFF2F6" />
    </>
  );
}

function DoorFlowers() {
  return (
    <>
      {/* lush little vines curving up both arch shoulders */}
      <path d="M14 78 Q9 58 13 37 Q16 26 24 19" fill="none" stroke="#7FB26C" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M66 78 Q71 58 67 37 Q64 26 56 19" fill="none" stroke="#7FB26C" strokeWidth="1.6" strokeLinecap="round" />
      {/* leaves */}
      <ellipse cx="10.5" cy="60" rx="3.2" ry="1.6" transform="rotate(-28 10.5 60)" fill="#96C682" />
      <ellipse cx="11.5" cy="44" rx="3" ry="1.5" transform="rotate(-38 11.5 44)" fill="#A8D494" />
      <ellipse cx="69.5" cy="58" rx="3.2" ry="1.6" transform="rotate(28 69.5 58)" fill="#96C682" />
      <ellipse cx="68.5" cy="42" rx="3" ry="1.5" transform="rotate(38 68.5 42)" fill="#A8D494" />
      {/* spring blossoms */}
      <MiniBlossom x={15} y={26} r={2.8} petal="#FFFFFF" center="#F5D86E" />
      <MiniBlossom x={65} y={26} r={2.6} petal="#FDE2EC" center="#F5D86E" />
      <MiniBlossom x={23} y={19} r={2.1} petal="#D8EECC" center="#F5D86E" />
      <MiniBlossom x={57} y={19} r={2.1} petal="#FFF4C8" center="#EFA878" />
      {/* base buds */}
      <MiniBlossom x={14} y={82} r={2.4} petal="#FDE2EC" center="#F5D86E" />
      <MiniBlossom x={66} y={82} r={2.2} petal="#FFFFFF" center="#F5D86E" />
    </>
  );
}

function DoorBlossoms() {
  return (
    <>
      {/* delicate sweeping cherry blossom branch */}
      <path d="M9 36 Q18 20 31 15" fill="none" stroke="#B6768A" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M18 25 Q24 27 27 32" fill="none" stroke="#B6768A" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M56 17 Q65 21 71 30" fill="none" stroke="#B6768A" strokeWidth="1.5" strokeLinecap="round" />
      {/* sakura blossoms */}
      <MiniBlossom x={14} y={28} r={3} petal="#FAD2E0" center="#E88EAA" />
      <MiniBlossom x={23} y={18} r={2.7} petal="#FDE6EE" center="#E88EAA" />
      <MiniBlossom x={26} y={31} r={2.1} petal="#F8C2D6" center="#E88EAA" />
      <MiniBlossom x={64} y={23} r={2.8} petal="#FAD2E0" center="#E88EAA" />
      <MiniBlossom x={56} y={18} r={2.1} petal="#FDE6EE" center="#E88EAA" />
      {/* drifting petals */}
      <ellipse cx="11" cy="57" rx="2.6" ry="1.4" transform="rotate(-35 11 57)" fill="#F9C6D8" />
      <ellipse cx="69" cy="52" rx="2.5" ry="1.4" transform="rotate(32 69 52)" fill="#FAD8E4" />
      <ellipse cx="15" cy="84" rx="2.8" ry="1.4" transform="rotate(-12 15 84)" fill="#F7C2D6" />
      <ellipse cx="63" cy="85" rx="2.5" ry="1.3" transform="rotate(14 63 85)" fill="#FDE0EA" />
      <MiniSparkle x={68} y={66} r={2} fill="#FFFFFF" />
    </>
  );
}

function DoorStrawberry() {
  return (
    <>
      {/* mini strawberry left shoulder */}
      <g transform="translate(14 27) rotate(-18)">
        <path d="M0 -3.5 C3.8 -3.5 4.4 1.6 0 5.6 C-4.4 1.6 -3.8 -3.5 0 -3.5Z" fill="#EE7488" />
        <path d="M-3.5 -3 L0 -1.4 L3.5 -3 L1.8 -5 L0 -3.4 L-1.8 -5Z" fill="#7AB66A" />
        <circle cx="-1.3" cy="0.2" r="0.55" fill="#FFF3C8" />
        <circle cx="1.4" cy="0.6" r="0.55" fill="#FFF3C8" />
        <circle cx="0" cy="2.6" r="0.55" fill="#FFF3C8" />
      </g>
      {/* mini strawberry right base */}
      <g transform="translate(65.5 80) rotate(12) scale(0.9)">
        <path d="M0 -3.5 C3.8 -3.5 4.4 1.6 0 5.6 C-4.4 1.6 -3.8 -3.5 0 -3.5Z" fill="#F08294" />
        <path d="M-3.5 -3 L0 -1.4 L3.5 -3 L1.8 -5 L0 -3.4 L-1.8 -5Z" fill="#7AB66A" />
        <circle cx="-1.2" cy="0.4" r="0.55" fill="#FFF3C8" />
        <circle cx="1.3" cy="0.8" r="0.55" fill="#FFF3C8" />
      </g>
      {/* white strawberry blossoms */}
      <MiniBlossom x={65} y={26} r={2.7} petal="#FFFFFF" center="#F5D26A" />
      <MiniBlossom x={14.5} y={81} r={2.1} petal="#FFFFFF" center="#F5D26A" />
      {/* dainty picnic gingham accent strip along doorstep */}
      <g opacity="0.72">
        <rect x="24" y="86.6" width="32" height="3.2" rx="1.6" fill="#FCE6EA" />
        {[26, 32, 38, 44, 50].map((gx) => (
          <rect key={gx} x={gx} y="86.6" width="3" height="3.2" fill="#F2A4B2" opacity="0.65" />
        ))}
      </g>
    </>
  );
}

function DoorBeach() {
  return (
    <>
      {/* cute pastel scallop shell left base */}
      <g transform="translate(14 82.5)">
        <path d="M-5.2 2 Q-5 -4.2 0 -4.8 Q5 -4.2 5.2 2 Q0 4 -5.2 2Z" fill="#FCE0CC" stroke="#E0A88A" strokeWidth="0.9" />
        <line x1="0" y1="3" x2="-2.6" y2="-3.4" stroke="#E4B296" strokeWidth="0.7" />
        <line x1="0" y1="3" x2="0" y2="-4.2" stroke="#E4B296" strokeWidth="0.7" />
        <line x1="0" y1="3" x2="2.6" y2="-3.4" stroke="#E4B296" strokeWidth="0.7" />
      </g>
      {/* tiny peach starfish right shoulder */}
      <g transform="translate(65.5 27) rotate(16)">
        <path
          d="M0 -4.6 L1.3 -1.4 L4.7 -1.2 L2.1 1 L3 4.3 L0 2.5 L-3 4.3 L-2.1 1 L-4.7 -1.2 L-1.3 -1.4Z"
          fill="#F6B89A"
          stroke="#E09472"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
      </g>
      {/* pearl shell top left */}
      <g transform="translate(14.5 27) rotate(-14)">
        <path d="M-4.4 1.6 Q-4.2 -3.6 0 -4 Q4.2 -3.6 4.4 1.6 Q0 3.2 -4.4 1.6Z" fill="#FDECF0" stroke="#DFB2BE" strokeWidth="0.8" />
        <circle cx="0" cy="0.2" r="1.1" fill="#FFFFFF" />
      </g>
      {/* gentle seafoam wave curls + sand sparkles */}
      <path d="M58 84 Q61 81 64 84 T70 84" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      <circle cx="11" cy="54" r="1.5" fill="#A0DCE8" />
      <MiniSparkle x={68} y={50} r={2.4} fill="#FFFFFF" />
      <circle cx="56" cy="18" r="1.3" fill="#F5E2B8" />
    </>
  );
}

function DoorSunflower() {
  return (
    <>
      {/* sunflowers on arch shoulders */}
      <g transform="translate(14 26)">
        <ellipse cx="4.5" cy="4" rx="3" ry="1.6" transform="rotate(30 4.5 4)" fill="#82B466" />
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
          <ellipse key={deg} cx="0" cy="-4.5" rx="1.6" ry="2.7" fill="#F6D048" transform={`rotate(${deg})`} />
        ))}
        <circle r="2.7" fill="#8C5A2C" />
        <circle cx="-0.7" cy="-0.7" r="0.8" fill="#B27A44" />
      </g>
      <g transform="translate(65.5 28) scale(0.88)">
        <ellipse cx="-4.2" cy="4" rx="3" ry="1.6" transform="rotate(-30 -4.2 4)" fill="#82B466" />
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => (
          <ellipse key={deg} cx="0" cy="-4.5" rx="1.6" ry="2.7" fill="#F8DA5A" transform={`rotate(${deg})`} />
        ))}
        <circle r="2.6" fill="#8C5A2C" />
      </g>
      {/* tiny golden sparkles & warm sunbeam accents */}
      <MiniSparkle x={12} y={56} r={2.5} fill="#F8D860" />
      <MiniSparkle x={68} y={52} r={2.6} fill="#FFF2A8" />
      {/* mini sunflower bud on doorstep corner */}
      <g transform="translate(14.5 82) scale(0.68)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <ellipse key={deg} cx="0" cy="-4.2" rx="1.7" ry="2.6" fill="#F6D048" transform={`rotate(${deg})`} />
        ))}
        <circle r="2.6" fill="#8C5A2C" />
      </g>
      <circle cx="64" cy="83.5" r="2.2" fill="#82B466" />
      <circle cx="66" cy="82.5" r="1.4" fill="#F6D048" />
    </>
  );
}

function DoorClouds() {
  return (
    <>
      {/* tiny dreamy crescent moon top-right */}
      <g transform="translate(65.5 23) rotate(-18)">
        <path
          d="M2 -4.8 A4.8 4.8 0 1 0 2 4.8 A3.4 3.4 0 1 1 2 -4.8Z"
          fill="#F9E4A2"
        />
      </g>
      {/* fluffy clouds */}
      <g fill="#FFFFFF" opacity="0.96">
        <ellipse cx="14" cy="28" rx="6.2" ry="3.4" />
        <ellipse cx="11.2" cy="26.4" rx="3.4" ry="2.8" />
        <ellipse cx="16.5" cy="26" rx="3.2" ry="2.6" />
      </g>
      <g fill="#FFFFFF" opacity="0.95">
        <ellipse cx="15" cy="84" rx="6.8" ry="3.4" />
        <ellipse cx="12" cy="82.2" rx="3.4" ry="2.6" />
        <ellipse cx="18" cy="82.6" rx="3.2" ry="2.4" />
      </g>
      <g fill="#FFFFFF" opacity="0.94">
        <ellipse cx="64.5" cy="84.2" rx="6.4" ry="3.1" />
        <ellipse cx="62" cy="82.6" rx="3.2" ry="2.3" />
        <ellipse cx="67.2" cy="82.8" rx="2.8" ry="2.2" />
      </g>
      {/* dreamy stars */}
      <MiniSparkle x={22} y={17} r={2.8} fill="#F9E4A2" />
      <MiniSparkle x={68} y={47} r={3} fill="#D4C4F0" />
      <MiniSparkle x={12} y={55} r={2.4} fill="#F9E4A2" />
      <circle cx="57" cy="17" r="1.1" fill="#FFFFFF" />
    </>
  );
}

function DoorAutumn() {
  return (
    <>
      {/* warm autumn leaves around shoulders */}
      <g transform="translate(13.5 26) rotate(-32)">
        <path d="M0 -5 C4 -2.5 4.2 2 0 5 C-4.2 2 -4 -2.5 0 -5Z" fill="#E69A64" />
        <line x1="0" y1="-3.5" x2="0" y2="5.5" stroke="#BA6C38" strokeWidth="0.7" />
      </g>
      <g transform="translate(66.5 27) rotate(36)">
        <path d="M0 -4.8 C3.8 -2.2 4 2 0 4.8 C-4 2 -3.8 -2.2 0 -4.8Z" fill="#D87D4E" />
        <line x1="0" y1="-3.2" x2="0" y2="5.2" stroke="#A65228" strokeWidth="0.7" />
      </g>
      <g transform="translate(11.5 55) rotate(-52) scale(0.82)">
        <path d="M0 -4.8 C3.8 -2.2 4 2 0 4.8 C-4 2 -3.8 -2.2 0 -4.8Z" fill="#F0BC78" />
      </g>
      <g transform="translate(68.5 52) rotate(48) scale(0.8)">
        <path d="M0 -4.8 C3.8 -2.2 4 2 0 4.8 C-4 2 -3.8 -2.2 0 -4.8Z" fill="#E6A06C" />
      </g>
      {/* cute tiny acorn on doorstep left */}
      <g transform="translate(15 82.5)">
        <path d="M-3.1 -0.6 Q0 4.4 3.1 -0.6Z" fill="#D49A64" />
        <path d="M-3.6 -0.8 Q0 -3.4 3.6 -0.8 Z" fill="#9A6440" />
        <line x1="0" y1="-2.4" x2="0.6" y2="-4.2" stroke="#7A4C2E" strokeWidth="0.9" strokeLinecap="round" />
      </g>
      {/* fallen golden leaf right base */}
      <g transform="translate(64.5 84) rotate(72) scale(0.88)">
        <path d="M0 -4.8 C3.8 -2.2 4 2 0 4.8 C-4 2 -3.8 -2.2 0 -4.8Z" fill="#E8925C" />
      </g>
    </>
  );
}

function DoorPumpkin() {
  return (
    <>
      {/* curling pumpkin vines on arch */}
      <path d="M13 36 Q10 26 19 20" fill="none" stroke="#7AA25C" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M67 36 Q70 26 61 20" fill="none" stroke="#7AA25C" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="13" cy="25" rx="2.8" ry="1.5" transform="rotate(-35 13 25)" fill="#8CB46A" />
      <ellipse cx="67" cy="25" rx="2.8" ry="1.5" transform="rotate(35 67 25)" fill="#8CB46A" />
      {/* warm glowing mini cottage fairy lights */}
      <circle cx="19" cy="19.5" r="1.9" fill="#FCE28C" />
      <circle cx="61" cy="19.5" r="1.9" fill="#FCE28C" />
      {/* cute mini pumpkin left base */}
      <g transform="translate(14.5 82.5)">
        <rect x="-1" y="-5.6" width="2" height="3" rx="0.8" fill="#6F944C" />
        <ellipse cx="-2.4" cy="0" rx="2.6" ry="3.4" fill="#F09E66" />
        <ellipse cx="2.4" cy="0" rx="2.6" ry="3.4" fill="#F09E66" />
        <ellipse cx="0" cy="0" rx="2.4" ry="3.6" fill="#E6844E" />
      </g>
      {/* tiny gourd/pumpkin right base */}
      <g transform="translate(65 83.2) scale(0.8)">
        <rect x="-1" y="-5.4" width="2" height="2.8" rx="0.8" fill="#6F944C" />
        <ellipse cx="-2.2" cy="0" rx="2.4" ry="3.2" fill="#F4B27A" />
        <ellipse cx="2.2" cy="0" rx="2.4" ry="3.2" fill="#F4B27A" />
        <ellipse cx="0" cy="0" rx="2.2" ry="3.4" fill="#EB9258" />
      </g>
      <MiniSparkle x={68} y={48} r={2.3} fill="#FFE8A6" />
    </>
  );
}

function DoorRain() {
  return (
    <>
      {/* cozy little rain cloud on upper-left shoulder */}
      <g fill="#B8CBE0">
        <ellipse cx="14.5" cy="25.5" rx="6.2" ry="3.3" />
        <ellipse cx="12" cy="23.8" rx="3.2" ry="2.5" fill="#CFDEEE" />
        <ellipse cx="17" cy="24" rx="2.8" ry="2.2" fill="#CFDEEE" />
      </g>
      {/* dainty teardrops */}
      <path d="M12.5 34 Q15 38 12.5 39 Q10 38 12.5 34Z" fill="#90B4D8" />
      <path d="M66.5 24 Q69.2 28.6 66.5 29.8 Q63.8 28.6 66.5 24Z" fill="#A0C0DE" />
      <path d="M68 48 Q70.2 51.6 68 52.6 Q65.8 51.6 68 48Z" fill="#90B4D8" />
      <path d="M11 58 Q13 61.2 11 62 Q9 61.2 11 58Z" fill="#A8C4E0" />
      {/* subtle glistening puddle ripple on doorstep */}
      <ellipse cx="15" cy="86" rx="5.6" ry="1.8" fill="#B8D2EC" opacity="0.72" />
      <ellipse cx="15" cy="86" rx="3.2" ry="1" fill="none" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.8" />
      <MiniSparkle x={65} y={81} r={2.1} fill="#FFFFFF" />
    </>
  );
}

function DoorChristmas() {
  return (
    <>
      {/* soft pine swag along upper arch shoulders */}
      <path d="M11 33 Q14 21 26 17" fill="none" stroke="#6FA87C" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M69 33 Q66 21 54 17" fill="none" stroke="#6FA87C" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M13 30 Q16 22 25 18" fill="none" stroke="#90C49A" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M67 30 Q64 22 55 18" fill="none" stroke="#90C49A" strokeWidth="1.5" strokeLinecap="round" />
      {/* tiny festive baubles */}
      <circle cx="13.5" cy="27" r="2.7" fill="#E46C7C" />
      <circle cx="12.7" cy="26.1" r="0.8" fill="#FFD6DC" />
      <circle cx="21" cy="20.5" r="2.2" fill="#F6D870" />
      <circle cx="66.5" cy="27" r="2.7" fill="#88BFE8" />
      <circle cx="65.7" cy="26.1" r="0.8" fill="#E4F4FF" />
      <circle cx="59" cy="20.5" r="2.2" fill="#E46C7C" />
      {/* festive little gift box on doorstep corner */}
      <g transform="translate(14.5 81.5)">
        <rect x="-4" y="-3.2" width="8" height="6.8" rx="1.2" fill="#F294A0" />
        <rect x="-1" y="-3.2" width="2" height="6.8" fill="#F8E290" />
        <rect x="-4" y="-0.6" width="8" height="1.8" fill="#F8E290" />
      </g>
      {/* tiny holly berries right base */}
      <g transform="translate(65 82.5)">
        <ellipse cx="-2.4" cy="0" rx="2.6" ry="1.4" transform="rotate(-24 -2.4 0)" fill="#76AC80" />
        <ellipse cx="2.4" cy="0" rx="2.6" ry="1.4" transform="rotate(24 2.4 0)" fill="#76AC80" />
        <circle cx="-0.9" cy="-0.8" r="1.4" fill="#E06474" />
        <circle cx="1.2" cy="-0.4" r="1.4" fill="#E06474" />
      </g>
      <MiniSparkle x={68} y={50} r={2.5} fill="#F8E290" />
    </>
  );
}
