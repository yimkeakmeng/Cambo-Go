<script setup lang="ts">
import {AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone} from 'lucide-vue-next';
import {useContactForm} from '@/composables/useContactForm';
import {useNavigation} from '@/composables/useNavigation';
import {DESTINATIONS} from '@/data/destinations';

const {inquiryDestination} = useNavigation();
const {
  formData,
  errors,
  submittedInquiry,
  clearError,
  handleSubmit,
  resetSubmission,
} = useContactForm(inquiryDestination);
</script>

<template>
  <div class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
    <div class="max-w-2xl space-y-2.5 mb-10">
      <p class="text-xs font-medium text-[#8A6826]">Contact &amp; Inquiries</p>
      <h1
        class="font-display text-4xl sm:text-5xl font-semibold text-[#1C1B18] tracking-tight text-balance"
      >
        Speak With Our Phnom Penh Advisory Desk
      </h1>
      <p class="text-sm sm:text-base text-[#5E5A50] leading-relaxed">
        Have questions about regional routes, seasonal travel conditions, or lesser-known
        provinces in Cambodia? Reach out using our agency channels or submit an inquiry
        below.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <aside
        class="lg:col-span-5 bg-[#F1EDE4] border border-[#DDD5C4] rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div class="space-y-1">
          <h2 class="font-display text-2xl font-semibold text-[#1C1B18]">
            Cambo-Go Travel Agency
          </h2>
          <p class="text-sm text-[#5E5A50]">
            Information &amp; Discovery Office · Kingdom of Cambodia
          </p>
        </div>

        <dl class="space-y-5 text-sm">
          <div class="flex items-start gap-3.5">
            <MapPin class="w-4 h-4 text-[#14533C] mt-1 shrink-0" aria-hidden="true" />
            <div class="space-y-0.5">
              <dt class="text-xs font-semibold text-[#1C1B18]">Office Address</dt>
              <dd class="text-[#5E5A50] leading-relaxed">
                No. 48 Preah Norodom Blvd, Sangkat Phsar Thmei 3, Khan Daun Penh,
                Phnom Penh 120203, Cambodia
              </dd>
            </div>
          </div>

          <div class="flex items-start gap-3.5">
            <Phone class="w-4 h-4 text-[#14533C] mt-1 shrink-0" aria-hidden="true" />
            <div class="space-y-0.5">
              <dt class="text-xs font-semibold text-[#1C1B18]">Telephone</dt>
              <dd class="font-mono tabular-nums text-[#5E5A50]">+855 23 880 412</dd>
            </div>
          </div>

          <div class="flex items-start gap-3.5">
            <Mail class="w-4 h-4 text-[#14533C] mt-1 shrink-0" aria-hidden="true" />
            <div class="space-y-0.5">
              <dt class="text-xs font-semibold text-[#1C1B18]">Email Channel</dt>
              <dd class="font-mono text-[#5E5A50]">hello@cambo-go.kh</dd>
            </div>
          </div>

          <div class="flex items-start gap-3.5">
            <Clock class="w-4 h-4 text-[#14533C] mt-1 shrink-0" aria-hidden="true" />
            <div class="space-y-0.5">
              <dt class="text-xs font-semibold text-[#1C1B18]">Advisory Hours</dt>
              <dd class="text-[#5E5A50]">
                Monday – Saturday · 08:00 – 17:30 (ICT)
              </dd>
            </div>
          </div>
        </dl>

        <div class="pt-4 border-t border-[#DDD5C4] text-xs text-[#5E5A50] leading-relaxed">
          Cambo-Go provides destination discovery and route guidance. For custom
          itineraries or local transport inquiries, our travel specialists respond
          within one business day.
        </div>
      </aside>

      <section class="lg:col-span-7 bg-white border border-[#E3DDD0] rounded-xl p-6 sm:p-8">
        <div
          v-if="submittedInquiry"
          class="py-8 px-4 text-center space-y-4"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2
            class="w-10 h-10 text-[#14533C] mx-auto"
            aria-hidden="true"
          />
          <h2 class="font-display text-3xl font-semibold text-[#1C1B18]">
            Inquiry Received
          </h2>
          <p class="text-sm text-[#5E5A50] max-w-md mx-auto leading-relaxed">
            Thank you,
            <span class="font-semibold text-[#1C1B18]">{{ submittedInquiry.fullName }}</span>.
            Your question regarding
            <span class="font-semibold text-[#14533C]">
              {{ submittedInquiry.destination }}
            </span>
            has been recorded. A Cambo-Go advisor will reply to
            <span class="font-mono text-xs text-[#1C1B18]">
              {{ submittedInquiry.email }}
            </span>.
          </p>
          <div class="pt-2">
            <button
              type="button"
              @click="resetSubmission"
              class="px-5 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>

        <form v-else @submit.prevent="handleSubmit" novalidate class="space-y-5">
          <div class="space-y-1 border-b border-[#F1EDE4] pb-4">
            <h2 class="font-display text-2xl font-semibold text-[#1C1B18]">
              Submit a Travel Inquiry
            </h2>
            <p class="text-xs text-[#5E5A50]">
              All fields marked with * are required before submission.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div class="space-y-1.5">
              <label for="contact-name" class="block text-xs font-semibold text-[#1C1B18]">
                Full Name *
              </label>
              <input
                id="contact-name"
                v-model="formData.fullName"
                @input="clearError('fullName')"
                type="text"
                placeholder="e.g., Sokha Dara"
                :aria-invalid="Boolean(errors.fullName)"
                :aria-describedby="errors.fullName ? 'error-name' : undefined"
                :class="[
                  'w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border rounded-md text-[#1C1B18] focus:outline-none',
                  errors.fullName
                    ? 'border-[#9E2A2B] focus:border-[#9E2A2B]'
                    : 'border-[#E3DDD0] focus:border-[#14533C]',
                ]"
              />
              <p
                v-if="errors.fullName"
                id="error-name"
                class="flex items-center gap-1.5 text-xs text-[#9E2A2B]"
              >
                <AlertCircle class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{{ errors.fullName }}</span>
              </p>
            </div>

            <div class="space-y-1.5">
              <label for="contact-email" class="block text-xs font-semibold text-[#1C1B18]">
                Email Address *
              </label>
              <input
                id="contact-email"
                v-model="formData.email"
                @input="clearError('email')"
                type="email"
                placeholder="name@example.com"
                :aria-invalid="Boolean(errors.email)"
                :aria-describedby="errors.email ? 'error-email' : undefined"
                :class="[
                  'w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border rounded-md text-[#1C1B18] focus:outline-none',
                  errors.email
                    ? 'border-[#9E2A2B] focus:border-[#9E2A2B]'
                    : 'border-[#E3DDD0] focus:border-[#14533C]',
                ]"
              />
              <p
                v-if="errors.email"
                id="error-email"
                class="flex items-center gap-1.5 text-xs text-[#9E2A2B]"
              >
                <AlertCircle class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{{ errors.email }}</span>
              </p>
            </div>
          </div>

          <div class="space-y-1.5">
            <label
              for="contact-destination"
              class="block text-xs font-semibold text-[#1C1B18]"
            >
              Destination or Topic *
            </label>
            <select
              id="contact-destination"
              v-model="formData.destination"
              @change="clearError('destination')"
              :aria-invalid="Boolean(errors.destination)"
              :aria-describedby="errors.destination ? 'error-destination' : undefined"
              :class="[
                'w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border rounded-md text-[#1C1B18] focus:outline-none cursor-pointer',
                errors.destination
                  ? 'border-[#9E2A2B] focus:border-[#9E2A2B]'
                  : 'border-[#E3DDD0] focus:border-[#14533C]',
              ]"
            >
              <option value="">Select a destination or topic...</option>
              <option value="General Cambodia Travel Inquiry">
                General Cambodia Travel Inquiry
              </option>
              <option value="Hidden Gems & Provincial Routes">
                Hidden Gems &amp; Provincial Routes
              </option>
              <option v-for="dest in DESTINATIONS" :key="dest.id" :value="dest.name">
                {{ dest.name }} ({{ dest.province }})
              </option>
            </select>
            <p
              v-if="errors.destination"
              id="error-destination"
              class="flex items-center gap-1.5 text-xs text-[#9E2A2B]"
            >
              <AlertCircle class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{{ errors.destination }}</span>
            </p>
          </div>

          <div class="space-y-1.5">
            <label for="contact-message" class="block text-xs font-semibold text-[#1C1B18]">
              Your Message *
            </label>
            <textarea
              id="contact-message"
              v-model="formData.message"
              @input="clearError('message')"
              rows="5"
              placeholder="Share which destinations, travel dates, or questions you would like help exploring..."
              :aria-invalid="Boolean(errors.message)"
              :aria-describedby="errors.message ? 'error-message' : undefined"
              :class="[
                'w-full px-3.5 py-2.5 text-sm bg-[#F9F7F2] border rounded-md text-[#1C1B18] focus:outline-none resize-y',
                errors.message
                  ? 'border-[#9E2A2B] focus:border-[#9E2A2B]'
                  : 'border-[#E3DDD0] focus:border-[#14533C]',
              ]"
            />
            <p
              v-if="errors.message"
              id="error-message"
              class="flex items-center gap-1.5 text-xs text-[#9E2A2B]"
            >
              <AlertCircle class="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{{ errors.message }}</span>
            </p>
          </div>

          <div class="pt-2">
            <button
              type="submit"
              class="px-6 py-2.5 text-sm font-semibold text-white bg-[#14533C] rounded-md hover:bg-[#0F3F2D] transition-colors cursor-pointer"
            >
              Submit Inquiry
            </button>
          </div>
        </form>
      </section>
    </div>
  </div>
</template>
