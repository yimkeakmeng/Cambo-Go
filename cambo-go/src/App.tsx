/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AboutView} from './components/AboutView';
import {ContactView} from './components/ContactView';
import {DestinationDetailView} from './components/DestinationDetailView';
import {DestinationsView} from './components/DestinationsView';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HomePage} from './components/HomePage';
import {useDestinations} from './composables/useDestinations';
import {useNavigation} from './composables/useNavigation';
import {DestinationCategory} from './types/destination';

export default function App() {
  const {
    route,
    selectedDestination,
    inquiryDestination,
    navigate,
    openDestinationDetail,
    inquireForDestination,
  } = useNavigation();

  const explorer = useDestinations();

  const handleExploreWithFilters = (options: {
    search?: string;
    category?: DestinationCategory | 'All';
    onlyHiddenGems?: boolean;
  }) => {
    explorer.applyFilterPreset({
      search: options.search,
      category: options.category,
      tier: options.onlyHiddenGems ? 'Hidden Gem' : 'All',
    });
    navigate('destinations');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1C1B18]">
      <Header activeRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onSelectDestination={openDestinationDetail}
            onExploreWithFilters={handleExploreWithFilters}
            onNavigate={(next) => navigate(next)}
          />
        )}

        {route === 'destinations' && (
          <DestinationsView
            explorer={explorer}
            onSelectDestination={openDestinationDetail}
          />
        )}

        {route === 'detail' && (
          <DestinationDetailView
            destination={selectedDestination}
            onBack={() => navigate('destinations')}
            onSelectDestination={openDestinationDetail}
            onInquire={inquireForDestination}
          />
        )}

        {route === 'about' && (
          <AboutView onNavigate={(next) => navigate(next)} />
        )}

        {route === 'contact' && (
          <ContactView initialDestination={inquiryDestination} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
