import {useCallback, useEffect, useState} from 'react';
import {DESTINATIONS} from '../data/destinations';
import {Destination, PageRoute} from '../types/destination';

export function useNavigation() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedDestination, setSelectedDestination] = useState<Destination>(
    DESTINATIONS[0],
  );
  const [inquiryDestination, setInquiryDestination] = useState<string>('');

  const scrollToTop = useCallback(() => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const navigate = useCallback(
    (nextRoute: PageRoute, section?: string) => {
      setRoute(nextRoute);
      if (section) {
        setTimeout(() => {
          const el = document.getElementById(section);
          if (el) el.scrollIntoView({behavior: 'smooth'});
        }, 60);
      } else {
        scrollToTop();
      }
    },
    [scrollToTop],
  );

  const openDestinationDetail = useCallback(
    (destination: Destination) => {
      setSelectedDestination(destination);
      setRoute('detail');
      scrollToTop();
    },
    [scrollToTop],
  );

  const inquireForDestination = useCallback(
    (destinationName: string) => {
      setInquiryDestination(destinationName);
      setRoute('contact');
      scrollToTop();
    },
    [scrollToTop],
  );

  useEffect(() => {
    if (route !== 'contact') {
      setInquiryDestination('');
    }
  }, [route]);

  return {
    route,
    selectedDestination,
    inquiryDestination,
    navigate,
    openDestinationDetail,
    inquireForDestination,
  };
}
