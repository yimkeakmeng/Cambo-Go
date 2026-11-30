import React from 'react';
import {SvgPlateType} from '../types/destination';

export const KhmerLotusDivider: React.FC<{className?: string}> = ({className = ''}) => {
  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[#DDD5C4]" />
      <svg
        width="52"
        height="18"
        viewBox="0 0 52 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#9B7732]"
      >
        {/* Symmetrical Khmer diamond & lotus petal motif */}
        <path
          d="M26 2L31 9L26 16L21 9L26 2Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M17 9C19.5 6 21.5 6 21.5 9C21.5 12 19.5 12 17 9Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M35 9C32.5 6 30.5 6 30.5 9C30.5 12 32.5 12 35 9Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path d="M2 9H14" stroke="#C5B99E" strokeWidth="1" />
        <path d="M38 9H50" stroke="#C5B99E" strokeWidth="1" />
        <circle cx="26" cy="9" r="1.5" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-[#DDD5C4]" />
    </div>
  );
};

export const EditorialDestinationPlate: React.FC<{
  plateType: SvgPlateType;
  title: string;
  province: string;
  className?: string;
}> = ({plateType, title, province, className = ''}) => {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#EFEAE0] flex flex-col justify-between p-6 select-none ${className}`}
      role="img"
      aria-label={`${title} architectural illustration`}
    >
      {/* Subtle symmetrical Khmer border frame */}
      <div
        className="absolute inset-3 border border-[#D4CBB8] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-4 border border-[#E5DEC9] pointer-events-none"
        aria-hidden="true"
      />

      {/* Top plate index line */}
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#6E6759]">
        <span>{province.toUpperCase()}</span>
        <span>CAMBODIA ARCHIVE</span>
      </div>

      {/* Central Symmetrical Khmer Vector Lithograph */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-2">
        {plateType === 'plate-temple' && (
          <svg
            viewBox="0 0 280 160"
            className="w-full max-w-[260px] h-auto text-[#14533C]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Sun disc */}
            <circle cx="140" cy="56" r="34" fill="#E3D7BC" />
            {/* Octagonal / stepped pre-Angkorian sanctuary silhouette */}
            <path
              d="M140 24L154 44H126L140 24Z"
              fill="#14533C"
              fillOpacity="0.92"
            />
            <rect x="122" y="44" width="36" height="14" fill="#14533C" fillOpacity="0.92" />
            <rect x="112" y="58" width="56" height="16" fill="#14533C" fillOpacity="0.88" />
            <rect x="102" y="74" width="76" height="20" fill="#14533C" fillOpacity="0.94" />
            <rect x="86" y="94" width="108" height="24" fill="#1C1B18" />
            {/* Side towers */}
            <path d="M72 68L82 82H62L72 68Z" fill="#9B7732" fillOpacity="0.7" />
            <rect x="60" y="82" width="24" height="36" fill="#2F3D35" />
            <path d="M208 68L218 82H198L208 68Z" fill="#9B7732" fillOpacity="0.7" />
            <rect x="196" y="82" width="24" height="36" fill="#2F3D35" />
            {/* Sanctuary doorway */}
            <rect x="128" y="88" width="24" height="30" fill="#EFEAE0" />
            <path d="M124 88L140 74L156 88H124Z" stroke="#9B7732" strokeWidth="1.5" />
            {/* Horizon terrace */}
            <line x1="28" y1="118" x2="252" y2="118" stroke="#9B7732" strokeWidth="1.4" />
            <line x1="48" y1="125" x2="232" y2="125" stroke="#C5B99E" strokeWidth="1" />
          </svg>
        )}

        {plateType === 'plate-river' && (
          <svg
            viewBox="0 0 280 160"
            className="w-full max-w-[260px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Horizon sun */}
            <circle cx="140" cy="62" r="28" fill="#DFC99B" />
            {/* Distant hills */}
            <path
              d="M24 88C60 66 95 72 135 84C175 64 215 68 256 88H24Z"
              fill="#14533C"
              fillOpacity="0.22"
            />
            {/* River horizon */}
            <line x1="24" y1="88" x2="256" y2="88" stroke="#14533C" strokeWidth="1.5" />
            {/* Mekong river contour waves */}
            <path
              d="M34 100C68 94 102 106 140 100C178 94 212 106 246 100"
              stroke="#14533C"
              strokeWidth="1.6"
            />
            <path
              d="M48 112C82 106 112 118 140 112C168 106 198 118 232 112"
              stroke="#9B7732"
              strokeWidth="1.3"
            />
            <path
              d="M68 124C98 119 118 129 140 124C162 119 182 129 212 124"
              stroke="#14533C"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Wooden skiff silhouette */}
            <path d="M112 86H168L160 92H120L112 86Z" fill="#1C1B18" />
          </svg>
        )}

        {plateType === 'plate-heritage' && (
          <svg
            viewBox="0 0 280 160"
            className="w-full max-w-[260px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Shophouse arcade & Khmer gable symmetry */}
            <rect x="44" y="64" width="192" height="60" stroke="#1C1B18" strokeWidth="1.4" fill="#F8F4EC" />
            {/* Classical pitched tiled roof */}
            <path d="M36 64L64 40H216L244 64H36Z" fill="#14533C" />
            <path d="M140 28L158 46H122L140 28Z" fill="#9B7732" />
            {/* Five arched colonial-Khmer colonnades */}
            <path d="M62 124V92C62 84 74 84 74 92V124" stroke="#1C1B18" strokeWidth="1.3" />
            <path d="M96 124V92C96 84 108 84 108 92V124" stroke="#1C1B18" strokeWidth="1.3" />
            <path d="M132 124V90C132 80 148 80 148 90V124" stroke="#9B7732" strokeWidth="1.6" />
            <path d="M172 124V92C172 84 184 84 184 92V124" stroke="#1C1B18" strokeWidth="1.3" />
            <path d="M206 124V92C206 84 218 84 218 92V124" stroke="#1C1B18" strokeWidth="1.3" />
            {/* Upper shuttered windows */}
            <rect x="63" y="70" width="10" height="10" fill="#14533C" fillOpacity="0.7" />
            <rect x="97" y="70" width="10" height="10" fill="#14533C" fillOpacity="0.7" />
            <rect x="135" y="68" width="10" height="12" fill="#9B7732" fillOpacity="0.85" />
            <rect x="173" y="70" width="10" height="10" fill="#14533C" fillOpacity="0.7" />
            <rect x="207" y="70" width="10" height="10" fill="#14533C" fillOpacity="0.7" />
            <line x1="28" y1="124" x2="252" y2="124" stroke="#9B7732" strokeWidth="1.2" />
          </svg>
        )}

        {(plateType === 'plate-highlands' || plateType === 'plate-coast') && (
          <svg
            viewBox="0 0 280 160"
            className="w-full max-w-[260px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Sun halo */}
            <circle cx="192" cy="48" r="22" fill="#DFC99B" />
            {/* Layered plateau ridges */}
            <path
              d="M24 120L82 64L132 96L176 52L256 120H24Z"
              fill="#14533C"
              fillOpacity="0.18"
            />
            <path
              d="M24 120L96 82L152 106L212 72L256 120H24Z"
              fill="#14533C"
              fillOpacity="0.85"
            />
            {/* Waterfall or ridge accent */}
            <path
              d="M174 84V120M180 88V120"
              stroke="#EFEAE0"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line x1="24" y1="120" x2="256" y2="120" stroke="#9B7732" strokeWidth="1.4" />
            <line x1="54" y1="127" x2="226" y2="127" stroke="#C5B99E" strokeWidth="1" />
          </svg>
        )}
      </div>

      {/* Bottom plate caption */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#D8D0C0] pt-2.5">
        <span className="font-display text-base font-semibold text-[#1C1B18] truncate pr-3">
          {title}
        </span>
        <span className="text-[11px] font-medium text-[#8A6826] whitespace-nowrap shrink-0">
          Architectural Plate
        </span>
      </div>
    </div>
  );
};
