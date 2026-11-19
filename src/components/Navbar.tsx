import React, { useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-[#063B3B]/95 backdrop-blur-xl border-b border-[#087F68]/40">
      <div className="max-w-[1200px] mx-auto px-[5%] flex items-center justify-between h-[60px] gap-8">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-serif-display text-[1.15rem] font-bold text-[#F8FBFC] whitespace-nowrap shrink-0 tracking-[0.03em] hover:text-[#A7D8C9] transition-colors"
        >
          Kalaiyarasan P.
        </a>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex min-[901px]:hidden flex-col gap-[5px] bg-transparent border-none cursor-pointer p-1.5"
        >
          <span
            className={`block w-[22px] h-[2px] bg-[#F8FBFC] transition-transform duration-300 ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-[22px] h-[2px] bg-[#F8FBFC] transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-[22px] h-[2px] bg-[#F8FBFC] transition-transform duration-300 ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>

        {/* Desktop navigation */}
        <ul className="hidden min-[901px]:flex items-center gap-[1.1rem] list-none">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`text-[0.72rem] font-medium tracking-[0.06em] uppercase px-2.5 py-1.5 rounded-[6px] border-b-2 transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#087F68] text-[#F8FBFC] border-[#A7D8C9]'
                      : 'text-[#D8EAE6] border-transparent hover:text-[#F8FBFC] hover:bg-[#087F68]/45 hover:border-[#087F68]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <ul className="flex min-[901px]:hidden flex-col bg-[#063B3B] px-[5%] py-6 border-b border-[#087F68]/40 list-none">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="border-b border-[#A7D8C9]/15 last:border-none">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`block py-3 px-3 my-0.5 rounded-[6px] text-[0.85rem] font-medium tracking-[0.06em] uppercase transition-colors ${
                    isActive
                      ? 'bg-[#087F68] text-[#F8FBFC]'
                      : 'text-[#D8EAE6] hover:bg-[#087F68]/40 hover:text-[#F8FBFC]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </nav>
  );
};
