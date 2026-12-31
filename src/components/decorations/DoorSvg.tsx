import type { DoorStatus } from '../../types/practice';

type Props = {
  status: DoorStatus;
  day: number;
  frame: string;
  panel: string;
  openColor: string;
};

export function DoorSvg({ status, day, frame, panel, openColor }: Props) {
  const isOpen = status === 'completed';
  const isSkipped = status === 'skipped';
  const isLocked = status === 'locked';

  const frameColor = isSkipped ? '#B8B0A8' : frame;
  const panelColor = isSkipped ? '#D2CBC3' : isOpen ? openColor : panel;
  const interior = isSkipped ? '#E8E4DE' : openColor;
  const opacity = isLocked ? 0.72 : 1;

  return (
    <svg viewBox="0 0 80 100" className="h-full w-full" aria-hidden="true" style={{ opacity }}>
      {/* floor shadow */}
      <ellipse cx="40" cy="94" rx="28" ry="4" fill="rgba(92,74,58,0.12)" />

      {/* wall niche */}
      <rect x="8" y="8" width="64" height="82" rx="10" fill="rgba(255,255,255,0.45)" />

      {isOpen ? (
        <>
          {/* cozy interior glow */}
          <rect x="18" y="16" width="44" height="66" rx="6" fill={interior} />
          <circle cx="40" cy="42" r="10" fill="rgba(255,255,255,0.55)" />
          {/* open door swung aside */}
          <path
            d="M48 16 H66 A6 6 0 0 1 72 22 V76 A6 6 0 0 1 66 82 H48 Z"
            fill={panelColor}
            stroke={frameColor}
            strokeWidth="2.5"
          />
          <circle cx="54" cy="50" r="2.2" fill="#F8E8A0" />
        </>
      ) : (
        <>
          <rect
            x="16"
            y="14"
            width="48"
            height="70"
            rx="8"
            fill={panelColor}
            stroke={frameColor}
            strokeWidth="3"
          />
          {/* panels */}
          <rect x="22" y="20" width="16" height="22" rx="3" fill="rgba(255,255,255,0.28)" />
          <rect x="42" y="20" width="16" height="22" rx="3" fill="rgba(255,255,255,0.28)" />
          <rect x="22" y="48" width="16" height="22" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="42" y="48" width="16" height="22" rx="3" fill="rgba(255,255,255,0.22)" />
          {/* knob */}
          <circle cx="54" cy="50" r="3" fill={isSkipped ? '#A8A098' : '#F8E8A0'} />
          <circle cx="54" cy="50" r="1.4" fill={isSkipped ? '#888078' : '#E8C860'} />
          {isLocked ? (
            <g transform="translate(34 44)">
              <rect x="2" y="8" width="10" height="8" rx="2" fill="#C4B8AA" />
              <path
                d="M4 8 V5 A3 3 0 0 1 10 5 V8"
                fill="none"
                stroke="#C4B8AA"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          ) : null}
        </>
      )}

      {/* day number badge */}
      <circle cx="40" cy="10" r="9" fill="white" opacity="0.92" />
      <text
        x="40"
        y="14"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="#5C4A3A"
        fontFamily="Nunito, sans-serif"
      >
        {day}
      </text>
    </svg>
  );
}
