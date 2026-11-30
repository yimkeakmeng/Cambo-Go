import {Suspense} from 'react';
import {ContactClient} from '@/components/ContactClient';

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 text-sm text-[#5E5A50]">
          Loading contact advisory desk...
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}
