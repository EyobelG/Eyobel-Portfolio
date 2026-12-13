import React from "react";

/**
 * Fixed full-viewport background texture layer behind all app content.
 * Swaps purely via CSS [data-texture] on <html> with zero external assets.
 */
export default function BackgroundTexture() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none"
    >
      {/* Shared inline SVG definitions: fractal noise filter + tileable topographic contours */}
      <svg className="absolute w-0 h-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="bg-film-grain-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>

          <pattern
            id="bg-topo-pattern"
            width="360"
            height="360"
            patternUnits="userSpaceOnUse"
          >
            {/* Outer flowing ridge contours */}
            <path
              d="M-20 80 C 40 40, 110 110, 180 70 C 250 30, 310 95, 380 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M-20 155 C 55 120, 125 185, 200 140 C 275 95, 320 165, 380 155"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M-20 250 C 50 285, 130 220, 210 265 C 285 305, 330 235, 380 250"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M-20 325 C 65 300, 145 350, 230 315 C 300 285, 340 335, 380 325"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />

            {/* Primary hill elevation loops */}
            <path
              d="M115 115 C 155 85, 230 92, 255 135 C 280 178, 245 235, 190 242 C 135 249, 82 212, 80 168 C 78 140, 95 128, 115 115 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M135 134 C 168 112, 215 118, 232 148 C 248 178, 222 214, 184 218 C 145 222, 108 196, 108 166 C 108 150, 120 143, 135 134 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M158 152 C 178 140, 202 145, 208 162 C 214 179, 198 195, 178 196 C 158 197, 140 182, 142 167 C 143 159, 149 156, 158 152 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />

            {/* Secondary hill / saddle contours wrapping tile edges */}
            <path
              d="M25 25 C 58 8, 92 22, 98 48 C 104 74, 76 96, 46 92 C 16 88, -4 62, 4 42 C 9 32, 16 29, 25 25 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M285 268 C 318 250, 350 264, 355 292 C 360 320, 330 340, 300 335 C 270 330, 254 304, 262 285 C 266 276, 274 273, 285 268 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <path
              d="M302 286 C 318 277, 334 285, 336 299 C 338 313, 323 323, 308 320 C 293 317, 285 304, 289 294 C 291 290, 296 288, 302 286 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
      </svg>

      {/* 1. Fine SVG Film Grain (Matte Paper) */}
      <div className="bg-texture-layer bg-texture-grain">
        <svg className="w-full h-full" aria-hidden="true">
          <rect width="100%" height="100%" filter="url(#bg-film-grain-filter)" />
        </svg>
      </div>

      {/* 2. Engineering Dot Matrix / Blueprint Grid */}
      <div className="bg-texture-layer bg-texture-grid" />

      {/* 3. Topographic Contour Lines */}
      <div className="bg-texture-layer bg-texture-topo">
        <svg className="w-full h-full" aria-hidden="true">
          <rect width="100%" height="100%" fill="url(#bg-topo-pattern)" />
        </svg>
      </div>

      {/* 4. Muted Mesh Gradient + Grain */}
      <div className="bg-texture-layer bg-texture-mesh">
        <div className="bg-mesh-orb bg-mesh-orb-1" />
        <div className="bg-mesh-orb bg-mesh-orb-2" />
        <div className="bg-mesh-orb bg-mesh-orb-3" />
        <svg className="bg-mesh-grain" aria-hidden="true">
          <rect width="100%" height="100%" filter="url(#bg-film-grain-filter)" />
        </svg>
      </div>
    </div>
  );
}
