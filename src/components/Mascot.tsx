import React from 'react';

export type MascotMood = 'happy' | 'excited' | 'panic' | 'crying' | 'party';

export const Mascot: React.FC<{
  mood: MascotMood;
  caption?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ mood, caption, size = 'md' }) => {
  const sizeClass =
    size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-32 h-32' : 'w-24 h-24';

  const animClass =
    mood === 'panic'
      ? 'animate-panic'
      : mood === 'party'
      ? 'animate-party'
      : 'animate-float';

  const bgRing =
    mood === 'panic'
      ? 'bg-rose-100 border-rose-300'
      : mood === 'crying'
      ? 'bg-sky-100 border-sky-300'
      : mood === 'party'
      ? 'bg-teal-100 border-teal-300'
      : 'bg-sky-100 border-sky-300';

  return (
    <div className="flex flex-col items-center gap-2 select-none">
      <div
        className={`relative rounded-full border-4 p-2 shadow-sm transition-colors duration-200 ${bgRing} ${animClass}`}
      >
        <svg
          viewBox="0 0 120 120"
          className={sizeClass}
          role="img"
          aria-label={`Maskot Burung Hantu Oli ekspresi ${mood}`}
        >
          {/* Graduation / Party Cap on party mood */}
          {mood === 'party' && (
            <g>
              <polygon points="60,3 34,16 60,25 86,16" fill="#082F49" stroke="#38BDF8" strokeWidth="2" strokeLinejoin="round" />
              <rect x="46" y="18" width="28" height="8" rx="3" fill="#0369A1" stroke="#38BDF8" strokeWidth="1.5" />
              <line x1="82" y1="17" x2="86" y2="30" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="86" cy="31" r="3" fill="#FBBF24" />
            </g>
          )}

          {/* Owl Feet */}
          <path d="M44 103 L40 110 M44 103 L44 111 M44 103 L48 110" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <path d="M76 103 L72 110 M76 103 L76 111 M76 103 L80 110" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />

          {/* Owl Wings */}
          <path
            d={
              mood === 'excited' || mood === 'party'
                ? 'M22 60 C10 48 8 68 18 82 C24 90 30 88 30 78 Z'
                : 'M24 58 C16 66 16 86 26 92 C31 94 33 84 31 66 Z'
            }
            fill="#0369A1"
            stroke="#082F49"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d={
              mood === 'excited' || mood === 'party'
                ? 'M98 60 C110 48 112 68 102 82 C96 90 90 88 90 78 Z'
                : 'M96 58 C104 66 104 86 94 92 C89 94 87 84 89 66 Z'
            }
            fill="#0369A1"
            stroke="#082F49"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Owl Ear Tufts */}
          <polygon points="26,38 19,16 44,28" fill="#0284C7" stroke="#082F49" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="94,38 101,16 76,28" fill="#0284C7" stroke="#082F49" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="28,34 24,22 39,29" fill="#38BDF8" />
          <polygon points="92,34 96,22 81,29" fill="#38BDF8" />

          {/* Main Owl Body & Head */}
          <ellipse cx="60" cy="64" rx="37" ry="40" fill="#0284C7" stroke="#082F49" strokeWidth="3.5" />

          {/* Cream Seafoam Belly */}
          <ellipse cx="60" cy="84" rx="23" ry="18" fill="#E0F2FE" />
          {/* Belly Feather Scallops */}
          <path
            d="M48 79 Q53 84 58 79 M62 79 Q67 84 72 79 M52 87 Q60 93 68 87"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Owl Facial Disc (Binocular Ring) */}
          <circle cx="44" cy="52" r="16" fill="#F0F9FF" stroke="#082F49" strokeWidth="2.8" />
          <circle cx="76" cy="52" r="16" fill="#F0F9FF" stroke="#082F49" strokeWidth="2.8" />
          {/* Bridge feather */}
          <path d="M55 44 L60 50 L65 44" fill="#0369A1" stroke="#082F49" strokeWidth="2" strokeLinejoin="round" />

          {/* Rosy Sea-Coral Cheeks */}
          <ellipse cx="30" cy="63" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75" />
          <ellipse cx="90" cy="63" rx="5.5" ry="3.2" fill="#FDA4AF" opacity="0.75" />

          {/* Eyes based on mood */}
          {mood === 'happy' && (
            <g>
              <circle cx="44" cy="52" r="8.5" fill="#FBBF24" />
              <circle cx="76" cy="52" r="8.5" fill="#FBBF24" />
              <circle cx="44" cy="52" r="5" fill="#082F49" />
              <circle cx="76" cy="52" r="5" fill="#082F49" />
              <circle cx="46" cy="49.5" r="2" fill="#FFFFFF" />
              <circle cx="78" cy="49.5" r="2" fill="#FFFFFF" />
            </g>
          )}

          {mood === 'excited' && (
            <g>
              <circle cx="44" cy="52" r="9.5" fill="#FBBF24" />
              <circle cx="76" cy="52" r="9.5" fill="#FBBF24" />
              <circle cx="44" cy="52" r="5.5" fill="#082F49" />
              <circle cx="76" cy="52" r="5.5" fill="#082F49" />
              <circle cx="46.5" cy="49" r="2.5" fill="#FFFFFF" />
              <circle cx="78.5" cy="49" r="2.5" fill="#FFFFFF" />
              <circle cx="41.5" cy="54.5" r="1.3" fill="#FEF08A" />
              <circle cx="73.5" cy="54.5" r="1.3" fill="#FEF08A" />
            </g>
          )}

          {mood === 'panic' && (
            <g>
              <circle cx="44" cy="52" r="10.5" fill="#FFFFFF" stroke="#082F49" strokeWidth="2" />
              <circle cx="76" cy="52" r="10.5" fill="#FFFFFF" stroke="#082F49" strokeWidth="2" />
              <circle cx="44" cy="52" r="3" fill="#082F49" />
              <circle cx="76" cy="52" r="3" fill="#082F49" />
              {/* Sweat drop */}
              <path d="M97 34 C102 42 102 48 97 48 C92 48 92 42 97 34 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.5" />
            </g>
          )}

          {mood === 'crying' && (
            <g>
              <rect x="38" y="56" width="11" height="24" rx="4" fill="#38BDF8" opacity="0.85" />
              <rect x="71" y="56" width="11" height="24" rx="4" fill="#38BDF8" opacity="0.85" />
              <path d="M36 52 L49 48 L37 45" fill="none" stroke="#082F49" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M84 52 L71 48 L83 45" fill="none" stroke="#082F49" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}

          {mood === 'party' && (
            <g>
              {/* Cool Ocean Sunglasses */}
              <rect x="30" y="44" width="26" height="15" rx="5" fill="#082F49" />
              <rect x="64" y="44" width="26" height="15" rx="5" fill="#082F49" />
              <line x1="56" y1="50" x2="64" y2="50" stroke="#082F49" strokeWidth="3" />
              <line x1="34" y1="48" x2="41" y2="55" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="68" y1="48" x2="75" y2="55" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {/* Owl Beak */}
          <polygon
            points="60,54 53,64 67,64"
            fill="#F59E0B"
            stroke="#92400E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {mood === 'panic' && (
            <ellipse cx="60" cy="69" rx="4.5" ry="5" fill="#991B1B" stroke="#78350F" strokeWidth="1.5" />
          )}
        </svg>
      </div>
      {caption && (
        <div className="bg-white border border-sky-200 rounded-2xl px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 text-center max-w-xs shadow-xs">
          {caption}
        </div>
      )}
    </div>
  );
};
