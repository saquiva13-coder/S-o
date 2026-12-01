import React, { useState } from 'react';
import { Specimen } from '../data/mycologyData';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  plateVariant: Specimen['plateVariant'];
}

export const BotanicalLinePlate: React.FC<{
  variant: Specimen['plateVariant'];
  code?: string;
}> = ({ variant, code }) => {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#ECECE5] p-8 text-[#1B4332]">
      {code && (
        <span className="font-mono text-[11px] tracking-widest text-[#525B54] absolute top-4 left-4 tabular-nums">
          {code}
        </span>
      )}
      <svg
        viewBox="0 0 240 180"
        className="h-36 w-48 stroke-[#1B4332] fill-none"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <line x1="20" y1="154" x2="220" y2="154" stroke="#9AA39C" strokeDasharray="3 4" />
        {variant === 'chaga' && (
          <g>
            <path d="M90 154 L94 42 C94 34 146 34 146 42 L150 154" stroke="#525B54" />
            <path d="M118 68 C138 62 158 72 156 96 C154 114 134 126 116 118 C102 112 104 76 118 68 Z" fill="#1B4332" fillOpacity="0.08" />
            <path d="M122 76 L142 82 M118 92 L146 94 M120 106 L140 104" />
            <circle cx="132" cy="88" r="2" fill="#1B4332" />
          </g>
        )}
        {variant === 'turkey_tail' && (
          <g>
            <path d="M54 130 C54 88 120 74 176 98 C162 124 94 134 54 130 Z" fill="#1B4332" fillOpacity="0.06" />
            <path d="M68 122 C74 96 122 86 164 102" />
            <path d="M82 118 C88 102 124 96 150 106" />
            <path d="M64 148 C68 118 118 110 154 124 C140 146 92 152 64 148 Z" fill="#1B4332" fillOpacity="0.04" />
            <path d="M46 154 L46 48" stroke="#525B54" />
          </g>
        )}
        {variant === 'psilocybe' && (
          <g>
            <path d="M76 82 C76 48 164 48 164 82 C142 88 98 88 76 82 Z" fill="#1B4332" fillOpacity="0.07" />
            <path d="M114 86 C112 110 116 132 120 154" />
            <path d="M126 86 C124 110 128 132 130 154" />
            <path d="M110 104 C120 108 128 106 132 102" />
            <path d="M88 83 L100 66 M104 85 L110 60 M120 86 L120 58 M136 85 L130 60 M152 83 L140 66" strokeOpacity="0.45" />
            <circle cx="120" cy="40" r="3" />
            <path d="M100 32 L114 38 M140 32 L126 38 M120 22 L120 34" strokeOpacity="0.5" />
          </g>
        )}
        {(variant === 'lions_mane' || variant === 'reishi' || variant === 'cordyceps') && (
          <g>
            <path d="M72 110 C72 64 168 64 168 110 C150 124 90 124 72 110 Z" fill="#1B4332" fillOpacity="0.07" />
            <path d="M116 118 L114 154 M126 118 L128 154" />
            <path d="M90 114 L90 132 M102 116 L102 136 M138 116 L138 136 M150 114 L150 132" strokeOpacity="0.5" />
          </g>
        )}
      </svg>
      <span className="font-mono text-[10px] tracking-widest uppercase text-[#525B54] absolute bottom-3 right-4">
        Lámina Botánica
      </span>
    </div>
  );
};

export const SafeSpecimenMedia: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  plateVariant,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className={`relative overflow-hidden ${className}`} role="img" aria-label={alt || fallbackTitle}>
        <BotanicalLinePlate variant={plateVariant} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
};
