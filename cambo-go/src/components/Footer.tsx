import React from 'react';
import {PageRoute} from '../types/destination';
import {KhmerLotusDivider} from './KhmerMotifs';

interface FooterProps {
  onNavigate: (route: PageRoute, section?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  return (
    <footer className="bg-[#F1EDE4] border-t border-[#E3DDD0] mt-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
        <KhmerLotusDivider className="mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-bold tracking-tight text-[#1C1B18] hover:text-[#14533C] transition-colors cursor-pointer"
            >
              Cambo-Go
            </button>
            <p className="text-sm leading-relaxed text-[#5E5A50] max-w-sm">
              A Cambodia-based travel discovery agency dedicated to helping local and
              international travelers explore iconic landmarks and hidden provincial
              gems across the Kingdom.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-sm font-semibold text-[#1C1B18]">Explore</h3>
            <ul className="space-y-2 text-sm text-[#5E5A50]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#14533C] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('destinations')}
                  className="hover:text-[#14533C] transition-colors cursor-pointer"
                >
                  All Destinations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#14533C] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#14533C] transition-colors cursor-pointer"
                >
                  Contact Advisory
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-sm font-semibold text-[#1C1B18]">Phnom Penh Office</h3>
            <p className="text-sm text-[#5E5A50] leading-relaxed">
              No. 48 Preah Norodom Blvd, Sangkat Phsar Thmei 3, Khan Daun Penh,
              Phnom Penh, Cambodia
            </p>
            <p className="text-sm text-[#5E5A50] font-mono tabular-nums">
              +855 23 880 412 · hello@cambo-go.kh
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#DDD5C4] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5E5A50]">
          <p>© {new Date().getFullYear()} Cambo-Go Travel Discovery Agency. All rights reserved.</p>
          <p>Curated by Team 7 · Fundamental Web Design · CADT IDT</p>
        </div>
      </div>
    </footer>
  );
};
