'use client';

import React, {useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Menu, X} from 'lucide-react';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {label: 'Home', href: '/'},
    {label: 'Destinations', href: '/destinations'},
    {label: 'Categories', href: '/#categories-section'},
    {label: 'About', href: '/about'},
    {label: 'Contact', href: '/contact'},
  ];

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E3DDD0]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-tight text-[#1C1B18] hover:text-[#14533C] transition-colors whitespace-nowrap shrink-0"
        >
          Cambo-Go
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E5A50]"
        >
          {navItems.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#14533C] font-semibold'
                    : 'text-[#5E5A50] hover:text-[#1C1B18]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9B7732]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/destinations"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Explore Gems
          </Link>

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

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E3DDD0] bg-[#F9F7F2] px-4 py-4 space-y-1"
        >
          {navItems.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#EFEAE0] text-[#14533C] font-semibold'
                    : 'text-[#1C1B18] hover:bg-[#F1EDE4]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/destinations"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2.5 px-4 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors"
            >
              Explore Gems
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};
