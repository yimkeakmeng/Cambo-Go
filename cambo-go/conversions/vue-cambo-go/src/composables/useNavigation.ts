import {ref} from 'vue';
import {DESTINATIONS} from '@/data/destinations';
import type {Destination, PageRoute} from '@/types/destination';

const route = ref<PageRoute>('home');
const selectedDestination = ref<Destination>(DESTINATIONS[0]);
const inquiryDestination = ref<string>('');

export function useNavigation() {
  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const navigate = (nextRoute: PageRoute, section?: string) => {
    if (nextRoute !== 'contact') {
      inquiryDestination.value = '';
    }
    route.value = nextRoute;

    if (section) {
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) el.scrollIntoView({behavior: 'smooth'});
      }, 60);
    } else {
      scrollToTop();
    }
  };

  const openDestinationDetail = (destination: Destination) => {
    selectedDestination.value = destination;
    route.value = 'detail';
    scrollToTop();
  };

  const inquireForDestination = (destinationName: string) => {
    inquiryDestination.value = destinationName;
    route.value = 'contact';
    scrollToTop();
  };

  return {
    route,
    selectedDestination,
    inquiryDestination,
    navigate,
    openDestinationDetail,
    inquireForDestination,
  };
}
