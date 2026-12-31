import { useId } from 'react';
import type { MotifId } from '../../config/monthThemes';
import type { DoorStatus } from '../../types/practice';
import { DoorThemeDecor } from './motifs';

type Props = {
  status: DoorStatus;
  day: number;
  frame: string;
  panel: string;
  openColor: string;
  motif?: MotifId;
  accent?: string;
};

const OUTER_ARCH = 'M13 85 V43 A27 27 0 0 1 67 43 V85 Z';
const FRAME_ARCH = 'M17 85 V43 A23 23 0 0 1 63 43 V85 Z';
const DOOR_LEAF = 'M20.5 85 V43 A19.5 19.5 0 0 1 59.5 43 V85 Z';

export function DoorSvg({
  status,
  day,
  frame,
  panel,
  openColor,
  motif = 'snow',
  accent,
}: Props) {
  const uid = useId().replace(/:/g, '');
  const isOpen = status === 'completed';
  const isSkipped = status === 'skipped';
  const isLocked = status === 'locked';
  const isAvailable = status === 'available';

  const frameColor = isSkipped ? '#B5ACA3' : frame;
  const panelColor = isSkipped ? '#D7D0C8' : isOpen ? openColor : panel;
  const interiorTint = isSkipped ? '#E8E4DE' : openColor;
  const accentColor = isSkipped ? '#B5ACA3' : accent ?? frame;
  const nicheFill = isAvailable ? 'rgba(255,252,244,0.88)' : isSkipped ? 'rgba(244,240,236,0.62)' : 'rgba(255,255,255,0.66)';
  const hardwareFill = isSkipped ? '#A8A098' : '#F6DA80';
  const hardwareStroke = isSkipped ? '#857C74' : '#C89D3C';
  const windowFill = isOpen
    ? '#FFF8DC'
    : isAvailable
      ? '#FFF7DF'
      : isSkipped
        ? '#E7E2DC'
        : 'rgba(255,255,255,0.72)';

  const bodyOpacity = isLocked ? 0.8 : 1;

  const panelGradId = `dp-${uid}`;
  const frameGradId = `df-${uid}`;
  const glowGradId = `dg-${uid}`;
  const openGradId = `do-${uid}`;
  const stepGradId = `ds-${uid}`;
  const doorClipId = `dc-${uid}`;
  const badgeStroke = isAvailable ? accentColor : isOpen ? frameColor : isSkipped ? '#C8C0B8' : 'rgba(255,255,255,0.9)';

  return (
    <svg viewBox="0 0 80 100" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={frameGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={frameColor} stopOpacity="0.88" />
          <stop offset="100%" stopColor={frameColor} stopOpacity="1" />
        </linearGradient>

        <linearGradient id={panelGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="28%" stopColor={panelColor} stopOpacity="1" />
          <stop offset="100%" stopColor={panelColor} stopOpacity="0.96" />
        </linearGradient>

        <radialGradient id={glowGradId} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFFBEF" stopOpacity="0.98" />
          <stop offset="48%" stopColor="#FFEFA8" stopOpacity="0.72" />
          <stop offset="100%" stopColor={interiorTint} stopOpacity="0.96" />
        </radialGradient>

        <linearGradient id={openGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={panelColor} stopOpacity="0.98" />
          <stop offset="100%" stopColor={frameColor} stopOpacity="0.9" />
        </linearGradient>

        <linearGradient id={stepGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isSkipped ? '#EFEBE6' : '#FFFDF8'} />
          <stop offset="100%" stopColor={isSkipped ? '#DDD6CE' : '#EDE2D6'} />
        </linearGradient>

        <clipPath id={doorClipId}>
          <path d={DOOR_LEAF} />
        </clipPath>
      </defs>

      {/* soft ambient shadow beneath doorstep */}
      <ellipse cx="40" cy="94" rx="29" ry="3.8" fill={isSkipped ? 'rgba(92,74,58,0.08)' : 'rgba(104,78,60,0.14)'} />

      {/* subtle welcoming halo for today's available door */}
      {isAvailable ? (
        <path
          d={OUTER_ARCH}
          fill="none"
          stroke={accentColor}
          strokeWidth="4.5"
          strokeLinejoin="round"
          opacity="0.28"
        />
      ) : null}

      <g style={{ opacity: bodyOpacity }}>
        {/* outer cottage stone/cream arch molding */}
        <path
          d={OUTER_ARCH}
          fill={nicheFill}
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d={OUTER_ARCH}
          fill="none"
          stroke={isSkipped ? 'rgba(140,128,118,0.2)' : 'rgba(120,88,68,0.14)'}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* inner colored wooden frame */}
        <path d={FRAME_ARCH} fill={`url(#${frameGradId})`} />
        {/* delicate frame rim highlight */}
        <path
          d="M18.6 84 V43 A21.4 21.4 0 0 1 61.4 43 V84"
          fill="none"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1"
        />

        {isOpen ? (
          <>
            {/* glowing fairy-tale doorway interior */}
            <path d={DOOR_LEAF} fill={`url(#${glowGradId})`} />
            <g clipPath={`url(#${doorClipId})`}>
              {/* subtle warm light spill cone from inside */}
              <polygon points="32,20 46,20 56,85 20,85" fill="#FFFDF2" opacity="0.32" />
              {/* tiny floating sparkles inside the open doorway */}
              <path
                d="M32 42 L33 44.6 L35.6 45.6 L33 46.6 L32 49.2 L31 46.6 L28.4 45.6 L31 44.6Z"
                fill="#FFFFFF"
                opacity="0.9"
              />
              <circle cx="28" cy="34" r="1.2" fill="#FFF6C4" />
              <circle cx="38" cy="58" r="1" fill="#FFFFFF" opacity="0.85" />
              {/* soft warm inner shadow along left jamb */}
              <rect x="20" y="20" width="3.5" height="65" fill="rgba(92,68,50,0.08)" />
              {/* cozy arched door swung open to the right */}
              <path
                d="M44 26 Q55 24 60 32 V83 L44 85 Z"
                fill={`url(#${openGradId})`}
                stroke={frameColor}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              {/* perspective inset panel on open door */}
              <path
                d="M47 34 Q53.5 32.5 57.5 37 V52 L47 53 Z"
                fill="rgba(255,255,255,0.28)"
              />
              <path
                d="M47 58 L57.5 57 V77 L47 78.5 Z"
                fill="rgba(255,255,255,0.2)"
              />
              {/* tiny golden handle on swung door */}
              <circle cx="48.5" cy="55.5" r="2.2" fill={hardwareFill} stroke={hardwareStroke} strokeWidth="0.7" />
              <circle cx="47.9" cy="54.9" r="0.65" fill="#FFFDF0" />
            </g>
            {/* subtle crisp doorway inner arch outline */}
            <path d={DOOR_LEAF} fill="none" stroke={frameColor} strokeWidth="1" opacity="0.45" />
          </>
        ) : (
          <>
            {/* closed arched door leaf */}
            <path d={DOOR_LEAF} fill={`url(#${panelGradId})`} />
            <g clipPath={`url(#${doorClipId})`}>
              {/* subtle vertical plank grooves */}
              <line x1="33.5" y1="22" x2="33.5" y2="85" stroke="rgba(92,70,54,0.07)" strokeWidth="0.8" />
              <line x1="46.5" y1="22" x2="46.5" y2="85" stroke="rgba(92,70,54,0.07)" strokeWidth="0.8" />
              {/* soft specular highlight down left edge */}
              <path d="M22.2 84 V43 A17.8 17.8 0 0 1 39 25.3" fill="none" stroke="rgba(255,255,255,0.48)" strokeWidth="1.6" strokeLinecap="round" />
              {/* gentle depth shade down right edge */}
              <rect x="57" y="20" width="3" height="66" fill="rgba(92,70,54,0.08)" />
            </g>
            <path d={DOOR_LEAF} fill="none" stroke={frameColor} strokeWidth="1" opacity="0.5" />

            {/* dainty arched cottage window */}
            <g>
              <path
                d="M31.5 47 V39 A8.5 8.5 0 0 1 48.5 39 V47 Z"
                fill={windowFill}
                stroke={frameColor}
                strokeWidth="1.35"
              />
              {/* delicate window cross mullions */}
              <line x1="40" y1="31" x2="40" y2="46.5" stroke={frameColor} strokeWidth="1" opacity="0.72" />
              <line x1="32" y1="40.5" x2="48" y2="40.5" stroke={frameColor} strokeWidth="1" opacity="0.72" />
              {/* glass glint */}
              {!isSkipped ? (
                <path d="M34.2 38.5 A5.8 5.8 0 0 1 38.2 33.4" fill="none" stroke="#FFFFFF" strokeWidth="1.1" strokeLinecap="round" opacity="0.9" />
              ) : null}
            </g>

            {/* tiny decorative recessed lower panels */}
            <g>
              <rect
                x="25"
                y="54.5"
                width="12.5"
                height="23"
                rx="3"
                fill="rgba(255,255,255,0.22)"
                stroke={isSkipped ? 'rgba(130,120,110,0.24)' : 'rgba(92,70,54,0.16)'}
                strokeWidth="0.9"
              />
              <rect
                x="42.5"
                y="54.5"
                width="12.5"
                height="23"
                rx="3"
                fill="rgba(255,255,255,0.22)"
                stroke={isSkipped ? 'rgba(130,120,110,0.24)' : 'rgba(92,70,54,0.16)'}
                strokeWidth="0.9"
              />
              {/* delicate top bevel highlights inside panels */}
              <line x1="27" y1="56" x2="35.5" y2="56" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" strokeLinecap="round" />
              <line x1="44.5" y1="56" x2="53" y2="56" stroke="rgba(255,255,255,0.55)" strokeWidth="0.8" strokeLinecap="round" />
            </g>

            {/* dainty left-edge brass hinges */}
            <rect x="19.2" y="45" width="2.4" height="5" rx="1" fill={hardwareFill} stroke={hardwareStroke} strokeWidth="0.55" />
            <rect x="19.2" y="69" width="2.4" height="5" rx="1" fill={hardwareFill} stroke={hardwareStroke} strokeWidth="0.55" />

            {/* small elegant door handle plate, knob & keyhole */}
            <g transform="translate(52.5 60.5)">
              <rect
                x="-2.1"
                y="-4.2"
                width="4.2"
                height="8.4"
                rx="2.1"
                fill={isSkipped ? '#C8C0B8' : '#EED07A'}
                stroke={hardwareStroke}
                strokeWidth="0.6"
              />
              <circle cx="0" cy="-1.2" r="2.1" fill={hardwareFill} stroke={hardwareStroke} strokeWidth="0.65" />
              <circle cx="-0.65" cy="-1.85" r="0.65" fill={isSkipped ? '#E8E4DE' : '#FFFDF2'} />
              <circle cx="0" cy="1.8" r="0.7" fill={hardwareStroke} />
              <line x1="0" y1="2.1" x2="0" y2="3.1" stroke={hardwareStroke} strokeWidth="0.7" strokeLinecap="round" />
            </g>
          </>
        )}

        {/* cozy curved stone doorstep */}
        <rect
          x="13"
          y="84.5"
          width="54"
          height="6.2"
          rx="3.1"
          fill={`url(#${stepGradId})`}
          stroke={isSkipped ? 'rgba(130,120,110,0.2)' : 'rgba(120,88,68,0.16)'}
          strokeWidth="0.9"
        />
        <line x1="17" y1="86" x2="63" y2="86" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" opacity="0.75" />

        {/* miniature theme-specific fairy-tale decorations */}
        <DoorThemeDecor motif={motif} skipped={isSkipped} locked={isLocked} />
      </g>

      {/* crisp centered padlock for locked future doors */}
      {isLocked ? (
        <g transform="translate(32.5 53)">
          <circle cx="7.5" cy="8.5" r="9.5" fill="rgba(255,252,248,0.88)" stroke="rgba(160,144,130,0.35)" strokeWidth="1" />
          <path
            d="M4.5 7.5 V5 A3 3 0 0 1 10.5 5 V7.5"
            fill="none"
            stroke="#9E9084"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <rect x="2.6" y="7.2" width="9.8" height="7.4" rx="2.2" fill="#C4B6A8" stroke="#9E9084" strokeWidth="0.8" />
          <circle cx="7.5" cy="10.4" r="1.15" fill="#6E5D4E" />
          <line x1="7.5" y1="11.2" x2="7.5" y2="12.7" stroke="#6E5D4E" strokeWidth="1" strokeLinecap="round" />
        </g>
      ) : null}

      {/* day number medallion resting at arch keystone */}
      <g>
        <circle
          cx="40"
          cy="11.2"
          r="9"
          fill={isSkipped ? '#F2EEEA' : '#FFFFFF'}
          stroke={badgeStroke}
          strokeWidth={isAvailable ? 2 : 1.2}
        />
        <text
          x="40"
          y="14.7"
          textAnchor="middle"
          fontSize="9.8"
          fontWeight="800"
          fill={isSkipped ? '#82786E' : '#5C4A3A'}
          fontFamily="Nunito, sans-serif"
        >
          {day}
        </text>
        {/* tiny sparkle star on completed door badge */}
        {isOpen ? (
          <path
            d="M47.8 4.4 L48.6 6.4 L50.6 7.2 L48.6 8 L47.8 10 L47 8 L45 7.2 L47 6.4Z"
            fill="#F6D468"
            stroke="#FFFFFF"
            strokeWidth="0.4"
          />
        ) : null}
        {/* tiny welcoming dot on today's badge */}
        {isAvailable ? (
          <circle cx="46.8" cy="6.2" r="2.1" fill={accentColor} stroke="#FFFFFF" strokeWidth="0.9" />
        ) : null}
      </g>
    </svg>
  );
}
