import React from 'react';

interface LogoProps {
  compact?: boolean;
  showTree?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  compact = false,
  showTree = true,
}) => {
  if (compact) {
    return (
      <svg
        viewBox="0 0 120 120"
        className="w-9 h-9 shrink-0"
        role="img"
        aria-label="Galactic-Currency Logo"
      >
        <defs>
          <radialGradient id="gcCompactGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#00F0FF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="56" fill="url(#gcCompactGlow)" />
        {/* Small Crescent Moon on top */}
        <path d="M 55 11 A 7.5 7.5 0 1 0 67 19 A 6 6 0 1 1 55 11 Z" fill="#FFD700" />
        {/* Thin Saturn Orbit Ring */}
        <ellipse
          cx="60"
          cy="60"
          rx="44"
          ry="13"
          transform="rotate(-18 60 60)"
          fill="none"
          stroke="#00F0FF"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
        {/* 8-Pointed Golden Nova Star */}
        <polygon
          points="60,24 67,46 86,34 74,53 96,60 74,67 86,86 67,74 60,96 53,74 34,86 46,67 24,60 46,53 34,34 53,46"
          fill="#FFD700"
          fillOpacity="0.92"
          stroke="#FFD700"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="60" r="7" fill="#050505" stroke="#00F0FF" strokeWidth="1.2" />
        <circle cx="60" cy="60" r="2.6" fill="#FFD700" />
        {/* 3 Orbiting Planets */}
        <circle cx="24" cy="71" r="2.8" fill="#00F0FF" />
        <circle cx="96" cy="49" r="2.6" fill="#8B5CF6" />
        <circle cx="75" cy="68" r="2.2" fill="#FFD700" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 440 430"
      className="w-full max-w-[360px] mx-auto select-none"
      role="img"
      aria-label="Galactic-Currency Cosmic Emblem and World Tree"
    >
      <defs>
        <radialGradient id="gcNovaAura" cx="50%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0.28" />
          <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.14" />
          <stop offset="80%" stopColor="#00F0FF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gcStarCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7C2" />
          <stop offset="45%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#C99700" />
        </radialGradient>
        <linearGradient id="gcOrbitGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#FFD700" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="gcTreeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00F0FF" />
          <stop offset="50%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient id="gcEarthLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFD700" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFD700" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Cosmic Aura */}
      <circle cx="220" cy="140" r="148" fill="url(#gcNovaAura)" />

      {/* Subtle Starfield */}
      <g fill="#F4F4F6" opacity="0.5">
        <circle cx="52" cy="48" r="1.3" />
        <circle cx="384" cy="54" r="1.5" />
        <circle cx="88" cy="120" r="1" />
        <circle cx="362" cy="116" r="1.2" />
        <circle cx="44" cy="210" r="1.1" />
        <circle cx="394" cy="218" r="1.2" />
        <circle cx="132" cy="34" r="1" />
        <circle cx="312" cy="38" r="1.2" />
      </g>

      {/* Small Crescent Moon on Top */}
      <g transform="translate(220, 30)">
        <path
          d="M -9 -11 A 13 13 0 1 0 13 6 A 10 10 0 1 1 -9 -11 Z"
          fill="#FFD700"
        />
      </g>

      {/* Thin Saturn Orbit Ring (Back Arc) */}
      <ellipse
        cx="220"
        cy="136"
        rx="118"
        ry="34"
        transform="rotate(-18 220 136)"
        fill="none"
        stroke="url(#gcOrbitGrad)"
        strokeWidth="1.4"
        strokeOpacity="0.45"
      />

      {/* Center Glowing Golden 8-Pointed Nova Star */}
      <g>
        <polygon
          points="220,52 236,102 282,74 254,120 304,136 254,152 282,198 236,170 220,220 204,170 158,198 186,152 136,136 186,120 158,74 204,102"
          fill="url(#gcStarCore)"
          stroke="#FFD700"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="220" cy="136" r="16" fill="#050505" stroke="#00F0FF" strokeWidth="1.5" />
        <circle cx="220" cy="136" r="6" fill="#FFD700" />
      </g>

      {/* Thin Saturn Orbit Ring (Front Arc) + 3 Small Orbiting Planets */}
      <path
        d="M 109 172 A 118 34 -18 0 0 331 100"
        fill="none"
        stroke="url(#gcOrbitGrad)"
        strokeWidth="1.8"
      />
      <circle cx="122" cy="166" r="5.5" fill="#00F0FF" stroke="#050505" strokeWidth="1.2" />
      <circle cx="316" cy="105" r="5" fill="#8B5CF6" stroke="#050505" strokeWidth="1.2" />
      <circle cx="256" cy="156" r="4.2" fill="#FFD700" stroke="#050505" strokeWidth="1.2" />

      {showTree && (
        <g>
          {/* Giant Tree Trunk & Branches reaching up into Stars */}
          <path
            d="M 220 278 C 220 250 220 232 220 224"
            fill="none"
            stroke="url(#gcTreeGrad)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 220 256 C 194 238 164 220 130 186"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 220 256 C 246 238 276 220 310 186"
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 180 227 C 156 207 130 198 106 166"
            fill="none"
            stroke="#FFD700"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 260 227 C 284 207 310 198 334 166"
            fill="none"
            stroke="#FFD700"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M 220 242 C 202 222 184 214 166 202"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 220 242 C 238 222 256 214 274 202"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Star Nodes on Branches */}
          <g fill="#FFD700">
            <circle cx="130" cy="186" r="2.8" />
            <circle cx="310" cy="186" r="2.8" />
            <circle cx="106" cy="166" r="2.5" />
            <circle cx="334" cy="166" r="2.5" />
          </g>

          {/* Earth Surface Horizon (Cijoho) */}
          <line x1="60" y1="296" x2="380" y2="296" stroke="url(#gcEarthLine)" strokeWidth="1.5" />
          <text
            x="375"
            y="290"
            textAnchor="end"
            fill="#FFD700"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            opacity="0.8"
          >
            CIJOHO 001 EARTH
          </text>

          {/* Trunk continuing into Earth */}
          <path
            d="M 220 278 L 220 310"
            stroke="url(#gcTreeGrad)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Roots Growing Downward into Earth with Golden Energy */}
          <g fill="none" strokeLinecap="round">
            <path d="M 220 306 C 206 334 168 354 114 384" stroke="#8B5CF6" strokeWidth="2.4" strokeOpacity="0.6" />
            <path d="M 220 306 C 234 334 272 354 326 384" stroke="#8B5CF6" strokeWidth="2.4" strokeOpacity="0.6" />
            <path d="M 220 308 C 210 344 190 374 168 408" stroke="#00F0FF" strokeWidth="2" strokeOpacity="0.55" />
            <path d="M 220 308 C 230 344 250 374 272 408" stroke="#00F0FF" strokeWidth="2" strokeOpacity="0.55" />
            <path d="M 220 310 C 220 350 220 382 220 416" stroke="#FFD700" strokeWidth="2.4" strokeOpacity="0.7" />

            {/* Golden Energy Pulses flowing through roots */}
            <path
              d="M 220 306 C 206 334 168 354 114 384"
              stroke="#FFD700"
              strokeWidth="2"
              className="animate-aether-flow"
            />
            <path
              d="M 220 306 C 234 334 272 354 326 384"
              stroke="#FFD700"
              strokeWidth="2"
              className="animate-aether-flow"
            />
            <path
              d="M 220 310 C 220 350 220 382 220 416"
              stroke="#FFD700"
              strokeWidth="2.2"
              className="animate-aether-flow"
            />
            <path
              d="M 220 308 C 210 344 190 374 168 408"
              stroke="#00F0FF"
              strokeWidth="1.6"
              className="animate-aether-flow"
            />
            <path
              d="M 220 308 C 230 344 250 374 272 408"
              stroke="#00F0FF"
              strokeWidth="1.6"
              className="animate-aether-flow"
            />
          </g>
        </g>
      )}
    </svg>
  );
};
