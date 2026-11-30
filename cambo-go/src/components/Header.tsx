import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PageRoute} from '../types/destination';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, section?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({activeRoute, onNavigate}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {label: string; route: PageRoute; section?: string; key: string}[] = [
    {label: 'Home', route: 'home', key: 'home'},
    {label: 'Destinations', route: 'destinations', key: 'destinations'},
    {label: 'Categories', route: 'home', section: 'categories-section', key: 'categories'},
    {label: 'About', route: 'about', key: 'about'},
    {label: 'Contact', route: 'contact', key: 'contact'},
  ];

  const handleLinkClick = (route: PageRoute, section?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, section);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E3DDD0]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-2xl font-bold tracking-tight text-[#1C1B18] hover:text-[#14533C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Cambo-Go
        </button>

        {/* Zone 2: 5 single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5A50]"
        >
          {navItems.map((item) => {
            const isCurrent =
              item.key === 'destinations'
                ? activeRoute === 'destinations' || activeRoute === 'detail'
                : item.key === 'categories'
                ? false
                : activeRoute === item.route;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleLinkClick(item.route, item.section)}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isCurrent
                    ? 'text-[#14533C] font-semibold'
                    : 'text-[#5E5A50] hover:text-[#1C1B18]'
                }`}
              >
                {item.label}
                {isCurrent && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9B7732]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('destinations')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore Gems
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#1C1B18] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E3DDD0] bg-[#F9F7F2] px-4 py-4 space-y-1"
        >
          {navItems.map((item) => {
            const isCurrent =
              item.key === 'destinations'
                ? activeRoute === 'destinations' || activeRoute === 'detail'
                : item.key === 'categories'
                ? false
                : activeRoute === item.route;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleLinkClick(item.route, item.section)}
                className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#EFEAE0] text-[#14533C] font-semibold'
                    : 'text-[#1C1B18] hover:bg-[#F1EDE4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleLinkClick('destinations')}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
            >
              Explore Gems
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
