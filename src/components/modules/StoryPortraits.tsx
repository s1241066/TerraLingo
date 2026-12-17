import React from 'react';
import { Crown, Moon, Skull } from 'lucide-react';
import type { CitizenAnimalType } from '../../three/PlanetScene';
import type {
  StoryBackdropTheme,
  StoryEndingAtmosphere,
  StoryEndingCategory,
  StoryMood,
} from '../../data/storyTypes';

interface PortraitProps {
  species: CitizenAnimalType | 'narrator';
  mood: StoryMood;
  className?: string;
}

export const StoryCharacterPortrait: React.FC<PortraitProps> = ({ species, mood, className = '' }) => {
  const isExcited = mood === 'excited' || mood === 'proud';
  const isShy = mood === 'shy';
  const isWorried = mood === 'worried' || mood === 'tragic';
  const isCurious = mood === 'curious' || mood === 'surprised';

  const renderEyes = (cxLeft: number, cxRight: number, cy: number, color = '#0f172a') => {
    if (mood === 'happy' || mood === 'proud') {
      return (
        <g>
          <path
            d={`M ${cxLeft - 7} ${cy + 1} Q ${cxLeft} ${cy - 7} ${cxLeft + 7} ${cy + 1}`}
            fill="none"
            stroke={color}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d={`M ${cxRight - 7} ${cy + 1} Q ${cxRight} ${cy - 7} ${cxRight + 7} ${cy + 1}`}
            fill="none"
            stroke={color}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </g>
      );
    }

    const r = mood === 'surprised' ? 6.8 : 5.6;
    return (
      <g>
        {isWorried && (
          <>
            <path d={`M ${cxLeft - 8} ${cy - 10} L ${cxLeft + 6} ${cy - 6}`} stroke={color} strokeWidth="2.6" strokeLinecap="round" />
            <path d={`M ${cxRight + 8} ${cy - 10} L ${cxRight - 6} ${cy - 6}`} stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}
        <circle cx={cxLeft} cy={cy} r={r} fill={color} />
        <circle cx={cxRight} cy={cy} r={r} fill={color} />
        <circle cx={cxLeft - 1.9} cy={cy - 1.9} r={isExcited ? 2.5 : 1.9} fill="#ffffff" />
        <circle cx={cxRight - 1.9} cy={cy - 1.9} r={isExcited ? 2.5 : 1.9} fill="#ffffff" />
        {mood === 'tragic' && (
          <>
            <ellipse cx={cxLeft - 2} cy={cy + 7} rx="2" ry="3.4" fill="#7dd3fc" opacity="0.9" />
            <ellipse cx={cxRight + 2} cy={cy + 7} rx="2" ry="3.4" fill="#7dd3fc" opacity="0.9" />
          </>
        )}
      </g>
    );
  };

  const renderBlush = (cxLeft: number, cxRight: number, cy: number) => (
    <g opacity={isShy ? 0.85 : isWorried ? 0.25 : 0.45}>
      <ellipse cx={cxLeft} cy={cy} rx="8.5" ry="4.2" fill="#fb7185" />
      <ellipse cx={cxRight} cy={cy} rx="8.5" ry="4.2" fill="#fb7185" />
    </g>
  );

  const renderMoodSparkle = () => {
    if (isCurious) {
      return (
        <g transform="translate(174, 34)">
          <circle cx="0" cy="0" r="14" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="0" y="5" textAnchor="middle" fontSize="16" fontWeight="900" fill="#92400e">
            {mood === 'surprised' ? '!' : '?'}
          </text>
        </g>
      );
    }
    if (isExcited) {
      return (
        <g transform="translate(174, 36)" fill="#fde047">
          <path d="M0 -13 L3.5 -3.5 L13 0 L3.5 3.5 L0 13 L-3.5 3.5 L-13 0 L-3.5 -3.5 Z" />
        </g>
      );
    }
    return null;
  };

  return (
    <svg
      viewBox="0 0 220 230"
      className={`select-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="furWhite3d" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </radialGradient>
        <radialGradient id="furAmber3d" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </radialGradient>
        <radialGradient id="furCat3d" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fed7aa" />
          <stop offset="55%" stopColor="#fb923c" />
          <stop offset="100%" stopColor="#9a3412" />
        </radialGradient>
        <radialGradient id="furBear3d" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="60%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>
        <radialGradient id="furMouse3d" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="62%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </radialGradient>
        <radialGradient id="birdSky3d" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="58%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </radialGradient>
      </defs>

      {species === 'rabbit' && (
        <g>
          <ellipse cx="80" cy="48" rx="17" ry="42" transform="rotate(-12 80 48)" fill="url(#furWhite3d)" stroke="#94a3b8" strokeWidth="2.5" />
          <ellipse cx="80" cy="50" rx="9" ry="29" transform="rotate(-12 80 50)" fill="#fbcfe8" />
          <ellipse cx="140" cy="48" rx="17" ry="42" transform="rotate(12 140 48)" fill="url(#furWhite3d)" stroke="#94a3b8" strokeWidth="2.5" />
          <ellipse cx="140" cy="50" rx="9" ry="29" transform="rotate(12 140 50)" fill="#fbcfe8" />
          <path d="M 52 225 C 54 166, 166 166, 168 225 Z" fill="#059669" stroke="#064e3b" strokeWidth="3" />
          <path d="M 88 175 L 110 198 L 132 175 Z" fill="#fef3c7" />
          <rect x="75" y="158" width="70" height="20" rx="10" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
          <circle cx="110" cy="184" r="10" fill="#fde047" stroke="#92400e" strokeWidth="2.5" />
          <circle cx="110" cy="184" r="5" fill="#0ea5e9" />
          <ellipse cx="110" cy="116" rx="52" ry="47" fill="url(#furWhite3d)" stroke="#94a3b8" strokeWidth="2.5" />
          {renderBlush(78, 142, 128)}
          {renderEyes(91, 129, 114)}
          <ellipse cx="110" cy="126" rx="5" ry="3.5" fill="#f472b6" />
          <path d={isWorried ? 'M 103 136 Q 110 130 117 136' : 'M 103 132 Q 110 139 117 132'} fill="none" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {species === 'dog' && (
        <g>
          <path d="M 56 92 L 64 36 L 98 72 Z" fill="#d97706" stroke="#78350f" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 64 82 L 69 49 L 89 72 Z" fill="#fde68a" />
          <path d="M 164 92 L 156 36 L 122 72 Z" fill="#d97706" stroke="#78350f" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 156 82 L 151 49 L 131 72 Z" fill="#fde68a" />
          <path d="M 48 225 C 52 164, 168 164, 172 225 Z" fill="#1e3a8a" stroke="#172554" strokeWidth="3" />
          <path d="M 86 168 C 96 196, 124 196, 134 168 Z" fill="#f8fafc" />
          <circle cx="110" cy="196" r="8" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
          <ellipse cx="110" cy="118" rx="54" ry="46" fill="url(#furAmber3d)" stroke="#92400e" strokeWidth="2.5" />
          <ellipse cx="110" cy="131" rx="34" ry="28" fill="#fffbeb" />
          <path d="M 74 78 C 82 54, 138 54, 146 78 Z" fill="#1e40af" stroke="#0f172a" strokeWidth="3" />
          <rect x="70" y="75" width="80" height="9" rx="4" fill="#fbbf24" />
          {renderBlush(78, 142, 128)}
          {renderEyes(90, 130, 112)}
          <ellipse cx="110" cy="126" rx="7" ry="5" fill="#1e293b" />
          <path d={isWorried ? 'M 102 138 Q 110 132 118 138' : 'M 102 135 Q 110 142 118 135'} fill="none" stroke="#1e293b" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {species === 'cat' && (
        <g>
          <path d="M 58 95 L 62 42 L 96 74 Z" fill="#fb923c" stroke="#9a3412" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 65 85 L 68 54 L 89 74 Z" fill="#fed7aa" />
          <path d="M 162 95 L 158 42 L 124 74 Z" fill="#fb923c" stroke="#9a3412" strokeWidth="3" strokeLinejoin="round" />
          <path d="M 155 85 L 152 54 L 131 74 Z" fill="#fed7aa" />
          <path d="M 52 225 C 55 166, 165 166, 168 225 Z" fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
          <rect x="74" y="158" width="72" height="20" rx="10" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
          <ellipse cx="110" cy="118" rx="52" ry="45" fill="url(#furCat3d)" stroke="#9a3412" strokeWidth="2.5" />
          <ellipse cx="110" cy="132" rx="28" ry="20" fill="#fff7ed" />
          <rect x="72" y="69" width="32" height="17" rx="8" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" />
          <rect x="116" y="69" width="32" height="17" rx="8" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.5" />
          <line x1="104" y1="77" x2="116" y2="77" stroke="#0f172a" strokeWidth="3" />
          {renderBlush(76, 144, 127)}
          {renderEyes(90, 130, 114)}
          <polygon points="105,124 115,124 110,130" fill="#fb7185" />
          <path d={isWorried ? 'M 102 137 Q 110 132 118 137' : 'M 102 133 Q 110 139 118 133'} fill="none" stroke="#431407" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {species === 'bear' && (
        <g>
          <circle cx="68" cy="74" r="21" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <circle cx="68" cy="74" r="11" fill="#fde68a" />
          <circle cx="152" cy="74" r="21" fill="#92400e" stroke="#451a03" strokeWidth="3" />
          <circle cx="152" cy="74" r="11" fill="#fde68a" />
          <path d="M 46 225 C 50 162, 170 162, 174 225 Z" fill="#6d28d9" stroke="#4c1d95" strokeWidth="3" />
          <path d="M 78 168 L 142 168 L 148 225 L 72 225 Z" fill="#fdf4ff" />
          <ellipse cx="110" cy="118" rx="56" ry="49" fill="url(#furBear3d)" stroke="#451a03" strokeWidth="2.5" />
          <ellipse cx="110" cy="130" rx="26" ry="20" fill="#fef3c7" />
          {renderBlush(75, 145, 126)}
          {renderEyes(89, 131, 111)}
          <ellipse cx="110" cy="123" rx="8" ry="5.5" fill="#451a03" />
          <path d={isWorried ? 'M 102 136 Q 110 131 118 136' : 'M 102 132 Q 110 139 118 132'} fill="none" stroke="#451a03" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {species === 'mouse' && (
        <g>
          <circle cx="62" cy="76" r="28" fill="url(#furMouse3d)" stroke="#64748b" strokeWidth="2.5" />
          <circle cx="62" cy="76" r="17" fill="#fbcfe8" />
          <circle cx="158" cy="76" r="28" fill="url(#furMouse3d)" stroke="#64748b" strokeWidth="2.5" />
          <circle cx="158" cy="76" r="17" fill="#fbcfe8" />
          <path d="M 55 225 C 58 168, 162 168, 165 225 Z" fill="#e11d48" stroke="#9f1239" strokeWidth="3" />
          <circle cx="110" cy="186" r="11" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
          <ellipse cx="110" cy="120" rx="49" ry="42" fill="url(#furMouse3d)" stroke="#64748b" strokeWidth="2.5" />
          {renderBlush(80, 140, 129)}
          {renderEyes(91, 129, 116)}
          <circle cx="110" cy="127" r="5" fill="#fb7185" />
          <path d={isWorried ? 'M 104 137 Q 110 132 116 137' : 'M 104 134 Q 110 139 116 134'} fill="none" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {species === 'bird' && (
        <g>
          <path d="M 96 68 Q 110 42 124 68" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
          <ellipse cx="55" cy="158" rx="22" ry="38" transform="rotate(24 55 158)" fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
          <ellipse cx="165" cy="158" rx="22" ry="38" transform="rotate(-24 165 158)" fill="#0284c7" stroke="#0369a1" strokeWidth="3" />
          <ellipse cx="110" cy="146" rx="52" ry="62" fill="url(#birdSky3d)" stroke="#0369a1" strokeWidth="2.5" />
          <ellipse cx="110" cy="162" rx="34" ry="40" fill="#f0f9ff" />
          <rect x="92" y="180" width="36" height="22" rx="5" fill="#f59e0b" stroke="#b45309" strokeWidth="2.5" />
          {renderBlush(76, 144, 122)}
          {renderEyes(89, 131, 112)}
          <polygon points="103,121 117,121 110,132" fill="#fbbf24" stroke="#b45309" strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}

      {species === 'narrator' && (
        <g>
          <circle cx="110" cy="118" r="64" fill="#1e1b4b" stroke="#fbbf24" strokeWidth="3.5" />
          <path d="M 74 96 Q 110 74 146 96 L 146 146 Q 110 130 74 146 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="2.5" />
          <line x1="110" y1="84" x2="110" y2="138" stroke="#b45309" strokeWidth="2.5" />
          <path d="M 110 44 L 116 60 L 132 64 L 116 68 L 110 84 L 104 68 L 88 64 L 104 60 Z" fill="#fde047" />
        </g>
      )}

      {renderMoodSparkle()}
    </svg>
  );
};

interface EndingIllustrationProps {
  artworkUrl: string;
  npcType: CitizenAnimalType;
  category: StoryEndingCategory;
  atmosphere: StoryEndingAtmosphere;
  titleEn: string;
  titleZh: string;
  cgSubtitleEn: string;
  fairytaleTagZh: string;
}

export const StoryEndingIllustration: React.FC<EndingIllustrationProps> = ({
  artworkUrl,
  npcType,
  category,
  titleEn,
  titleZh,
  cgSubtitleEn,
  fairytaleTagZh,
}) => {
  const isGood = category === 'good';
  const isBad = category === 'bad';
  const isDeath = category === 'death';

  return (
    <div
      className={`relative w-full aspect-[16/9] max-h-[270px] sm:max-h-[340px] rounded-2xl overflow-hidden border-2 shadow-2xl select-none bg-slate-950 ${
        isGood
          ? 'border-amber-300 shadow-amber-500/20'
          : isBad
          ? 'border-indigo-400/75 shadow-indigo-500/20'
          : 'border-rose-600/85 shadow-rose-900/40'
      }`}
    >
      {/* 2D Storybook Ending Painting */}
      <img
        src={artworkUrl}
        alt={titleEn}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${
          isGood
            ? 'brightness-105 saturate-110'
            : isBad
            ? 'brightness-90 saturate-90'
            : 'brightness-75 contrast-115 saturate-95'
        }`}
      />

      {/* Atmospheric Edge Vignette */}
      <div
        className={`absolute inset-0 ${
          isGood
            ? 'bg-gradient-to-t from-slate-950/90 via-transparent to-amber-300/10'
            : isBad
            ? 'bg-gradient-to-t from-slate-950/92 via-indigo-950/20 to-slate-950/25'
            : 'bg-gradient-to-t from-black/95 via-rose-950/25 to-black/55'
        }`}
      />

      {/* 2D Fairytale Ink Framing & Spooky Death Motifs */}
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {isGood && (
          <g stroke="#fde68a" strokeOpacity="0.45" strokeWidth="2" fill="none">
            <rect x="14" y="14" width="772" height="422" rx="14" />
          </g>
        )}

        {isBad && (
          <g stroke="#a5b4fc" strokeOpacity="0.35" strokeWidth="1.8" fill="none">
            <rect x="14" y="14" width="772" height="422" rx="14" strokeDasharray="10 6" />
          </g>
        )}

        {isDeath && (
          <g>
            {/* Dark creeping fairytale thorns on top & side corners */}
            <path
              d="M 0 0 Q 75 55 155 24 Q 95 85 185 88 L 0 130 Z"
              fill="#090308"
              fillOpacity="0.72"
            />
            <path
              d="M 800 0 Q 715 58 635 28 Q 695 88 605 92 L 800 135 Z"
              fill="#090308"
              fillOpacity="0.72"
            />
            {/* Cracked enchanted mirror lines */}
            <g stroke="#fda4af" strokeWidth="1.6" strokeOpacity="0.52" fill="none">
              <path d="M 0 18 L 210 148 L 115 268 L 0 340" />
              <path d="M 800 18 L 590 135 L 685 245 L 800 330" />
              <path d="M 210 148 L 325 188" />
              <path d="M 590 135 L 475 178" />
            </g>

            {/* Eerie glowing crimson eyes watching in the shadows */}
            <g opacity="0.92">
              <path d="M 98 118 Q 112 108 124 118 Q 112 126 98 118 Z" fill="#f43f5e" />
              <path d="M 134 118 Q 148 108 160 118 Q 148 126 134 118 Z" fill="#f43f5e" />
              <circle cx="111" cy="118" r="2.2" fill="#fff1f2" />
              <circle cx="147" cy="118" r="2.2" fill="#fff1f2" />

              <path d="M 656 112 Q 668 103 678 112 Q 668 119 656 112 Z" fill="#fb7185" />
              <path d="M 686 112 Q 698 103 708 112 Q 698 119 686 112 Z" fill="#fb7185" />
            </g>

            {/* Spooky Storybook Emblem in upper-right corner (Poisoned Skull-Apple or Broken Midnight Crest) */}
            {(npcType === 'rabbit' || npcType === 'bear' || npcType === 'cat') && (
              <g transform="translate(722, 94)" opacity="0.9">
                <circle cx="0" cy="0" r="34" fill="#14040a" fillOpacity="0.82" stroke="#f43f5e" strokeWidth="1.8" />
                {/* Poisoned apple silhouette with hollow skull face */}
                <path
                  d="M 0 -17 C -15 -22 -24 -7 -19 9 C -14 21 -4 23 0 19 C 4 23 14 21 19 9 C 24 -7 15 -22 0 -17 Z"
                  fill="#9f1239"
                  stroke="#fda4af"
                  strokeWidth="1.4"
                />
                <path d="M -2 -18 Q 3 -27 11 -26 Q 6 -18 0 -18 Z" fill="#10b981" />
                <circle cx="-6" cy="-1" r="3.8" fill="#090308" />
                <circle cx="6" cy="-1" r="3.8" fill="#090308" />
                <path d="M -3 8 L 0 4 L 3 8 Z" fill="#090308" />
                <path d="M -5 14 L -5 18 M 0 14 L 0 18 M 5 14 L 5 18" stroke="#090308" strokeWidth="1.8" />
              </g>
            )}

            {(npcType === 'dog' || npcType === 'mouse' || npcType === 'bird') && (
              <g transform="translate(722, 94)" opacity="0.9">
                <circle cx="0" cy="0" r="34" fill="#0b0614" fillOpacity="0.84" stroke="#fb7185" strokeWidth="1.8" />
                {/* Shattered midnight clock face */}
                <circle cx="0" cy="0" r="22" fill="#1e1b4b" stroke="#fda4af" strokeWidth="1.4" />
                <path d="M 0 -16 L 0 0 L 11 9" stroke="#f43f5e" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                <path d="M -17 -14 L 5 2 L 18 16" stroke="#fecdd3" strokeWidth="1.3" strokeOpacity="0.75" fill="none" />
                <circle cx="0" cy="0" r="3" fill="#fda4af" />
              </g>
            )}
          </g>
        )}
      </svg>

      {/* Top Classification Seal */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
        <div
          className={`px-3 py-1 rounded-lg text-xs font-black tracking-wide flex items-center gap-1.5 shadow-lg border backdrop-blur-md ${
            isGood
              ? 'bg-amber-400/95 text-slate-950 border-amber-200'
              : isBad
              ? 'bg-indigo-950/90 text-indigo-100 border-indigo-400/60'
              : 'bg-rose-950/95 text-rose-100 border-rose-500/80'
          }`}
        >
          {isGood ? (
            <Crown className="w-3.5 h-3.5" />
          ) : isBad ? (
            <Moon className="w-3.5 h-3.5" />
          ) : (
            <Skull className="w-3.5 h-3.5 text-rose-400" />
          )}
          <span>{isGood ? '好結局' : isBad ? '壞結局' : '死亡結局'}</span>
        </div>

        <span className="px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md text-[11px] font-bold text-slate-200 border border-white/15">
          {fairytaleTagZh}
        </span>
      </div>

      {/* Bottom 2D Illustration Caption */}
      <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-5">
        <h3 className="text-base sm:text-xl font-black text-white leading-tight drop-shadow">
          {titleZh}
        </h3>
        <p className="text-xs text-slate-200/95 mt-1 line-clamp-1">{cgSubtitleEn}</p>
      </div>
    </div>
  );
};

export const StoryStageBackdrop: React.FC<{ theme: StoryBackdropTheme }> = ({ theme }) => {
  const paletteMap: Record<StoryBackdropTheme, { sky: string }> = {
    clockwork_street: { sky: 'from-slate-900 via-emerald-950 to-teal-900' },
    royal_parade: { sky: 'from-indigo-950 via-amber-950/60 to-slate-900' },
    starlight_rail: { sky: 'from-slate-950 via-sky-950 to-indigo-950' },
    london_tearoom: { sky: 'from-purple-950 via-slate-900 to-rose-950' },
    bellflower_garden: { sky: 'from-rose-950 via-slate-900 to-emerald-950' },
    sky_clouds: { sky: 'from-sky-800 via-cyan-900 to-indigo-950' },
  };
  return (
    <div className={`absolute inset-0 bg-gradient-to-b ${paletteMap[theme].sky} pointer-events-none`} />
  );
};
