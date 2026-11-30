import React from 'react';
import {ArrowRight} from 'lucide-react';
import {PageRoute} from '../types/destination';
import {KhmerLotusDivider} from './KhmerMotifs';

interface AboutViewProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({onNavigate}) => {
  const services = [
    {
      number: '01',
      title: 'Curated Landmark Discovery',
      description:
        'Organized destination profiles pairing historical context, architectural notes, and practical seasonal guidance for Cambodia’s celebrated monuments.',
    },
    {
      number: '02',
      title: 'Hidden Gem Spotlights',
      description:
        'Dedicated coverage of lesser-known provincial treasures—from Sambor Prei Kuk brick temples to Koh Kong waterfalls and Kratie’s Mekong river islands.',
    },
    {
      number: '03',
      title: 'Category & Regional Navigation',
      description:
        'Structured search and filtering across historical, cultural, natural, beach, and adventure destinations to simplify route discovery.',
    },
    {
      number: '04',
      title: 'Local Travel Advisory',
      description:
        'Direct communication channels with our Phnom Penh agency team for personalized route suggestions, provincial transport advice, and inquiry support.',
    },
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
      {/* Intro Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs font-medium text-[#8A6826]">About Cambo-Go</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#1C1B18] tracking-tight leading-[1.08] text-balance">
            Connecting Travelers With Cambodia’s Living Heritage
          </h1>
          <p className="text-base text-[#36332D] leading-relaxed">
            Cambo-Go is a Cambodia-based travel discovery agency built to solve a
            common challenge faced by both local and international visitors: with
            remarkable attractions scattered across twenty-five provinces, finding
            authentic lesser-known destinations can be difficult.
          </p>
          <p className="text-base text-[#5E5A50] leading-relaxed">
            By uniting classic Khmer cultural appreciation with clean, organized
            modern navigation, we help travelers look beyond crowded circuits and
            create meaningful memories throughout Cambodia.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('destinations')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
            >
              <span>Browse Destinations</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 text-sm font-semibold text-[#14533C] bg-white border border-[#DDD5C4] rounded-md hover:border-[#14533C] transition-colors cursor-pointer"
            >
              Contact Our Team
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#DDD5C4] bg-white">
          <img
            src="/src/assets/images/royal_palace_phnom_penh_1795963540522.jpg"
            alt="Royal Palace golden Khmer spires in Phnom Penh, Cambodia"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover min-h-[300px]"
          />
        </div>
      </div>

      <KhmerLotusDivider className="mb-14" />

      {/* Mission, Vision, Objective */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white border border-[#E3DDD0] rounded-xl p-6 space-y-2.5">
          <p className="text-xs font-mono text-[#8A6826]">01 · MISSION</p>
          <h2 className="font-display text-2xl font-semibold text-[#1C1B18]">
            Accessible Destination Discovery
          </h2>
          <p className="text-sm text-[#5E5A50] leading-relaxed">
            Provide clear, reliable, and visually organized travel information that
            helps visitors discover both celebrated landmarks and hidden regional
            wonders across Cambodia.
          </p>
        </div>

        <div className="bg-white border border-[#E3DDD0] rounded-xl p-6 space-y-2.5">
          <p className="text-xs font-mono text-[#8A6826]">02 · VISION</p>
          <h2 className="font-display text-2xl font-semibold text-[#1C1B18]">
            Balanced Regional Tourism
          </h2>
          <p className="text-sm text-[#5E5A50] leading-relaxed">
            Encourage thoughtful exploration across every province—celebrating Khmer
            craftsmanship, rural communities, coastal sanctuaries, and protected
            rainforest corridors.
          </p>
        </div>

        <div className="bg-white border border-[#E3DDD0] rounded-xl p-6 space-y-2.5">
          <p className="text-xs font-mono text-[#8A6826]">03 · OBJECTIVE</p>
          <h2 className="font-display text-2xl font-semibold text-[#1C1B18]">
            Effortless Exploration
          </h2>
          <p className="text-sm text-[#5E5A50] leading-relaxed">
            Deliver a responsive, intuitive discovery experience where local and
            international travelers can search, filter by province or theme, and
            plan unforgettable journeys.
          </p>
        </div>
      </section>

      {/* Services & Proposal Attribution */}
      <section className="bg-[#F1EDE4] border border-[#DDD5C4] rounded-xl p-6 sm:p-10 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-[#8A6826]">What We Offer</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1B18]">
            Agency Services &amp; Discovery Focus
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="bg-white border border-[#E3DDD0] rounded-lg p-6 space-y-2"
            >
              <span className="font-mono text-xs font-medium text-[#8A6826]">
                {service.number}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[#1C1B18]">
                {service.title}
              </h3>
              <p className="text-sm text-[#5E5A50] leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#DDD5C4] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5E5A50]">
          <span>
            Project Proposal: Cambo-Go Travel Agency Website · Team 7 (Vorn Chandavid,
            Yim Keakmeng, Cheuchoeun Jamebie)
          </span>
          <span>CADT IDT · Fundamental Web Design</span>
        </div>
      </section>
    </div>
  );
};
