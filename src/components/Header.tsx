import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenConsult: () => void;
}

const NAV_LINKS = [
  { href: '#compendio', label: 'Compendio' },
  { href: '#psilocibina', label: 'Psilocibina' },
  { href: '#evidencia', label: 'Evidencia' },
  { href: '#consultorio', label: 'Consultorio' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenConsult }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFDFD6] bg-[#F6F6F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#inicio"
          className="font-serif text-2xl font-medium tracking-tight text-[#161A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
        >
          Micelia
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#525B54]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#1B4332] hover:text-[#161A17] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#1B4332] px-4 py-2 text-sm font-medium text-[#F6F6F2] whitespace-nowrap shrink-0 hover:bg-[#143326] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            Agendar consulta
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-[#DFDFD6] p-2.5 text-[#161A17] hover:bg-[#ECECE5] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFDFD6] bg-[#F6F6F2] px-6 py-4">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-2 text-base font-medium text-[#161A17] border-b border-[#ECECE5]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsult();
              }}
              className="mt-2 w-full rounded-md bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-[#F6F6F2] text-center cursor-pointer"
            >
              Agendar consulta
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
