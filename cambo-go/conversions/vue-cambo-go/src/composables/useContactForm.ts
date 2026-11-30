import {reactive, ref, watch} from 'vue';
import type {Ref} from 'vue';
import type {ContactInquiry} from '@/types/destination';

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  destination?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useContactForm(initialDestination?: Ref<string>) {
  const formData = reactive<ContactInquiry>({
    fullName: '',
    email: '',
    destination: initialDestination?.value ?? '',
    message: '',
  });

  const errors = reactive<ContactFormErrors>({});
  const submittedInquiry = ref<ContactInquiry | null>(null);

  if (initialDestination) {
    watch(initialDestination, (nextDest) => {
      if (nextDest) {
        formData.destination = nextDest;
        submittedInquiry.value = null;
      }
    });
  }

  const clearError = (field: keyof ContactFormErrors) => {
    if (errors[field]) {
      errors[field] = undefined;
    }
  };

  const validate = (): boolean => {
    errors.fullName = formData.fullName.trim()
      ? undefined
      : 'Please enter your full name.';

    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      errors.email =
        'Please enter a valid email address (e.g., name@example.com).';
    } else {
      errors.email = undefined;
    }

    errors.destination = formData.destination.trim()
      ? undefined
      : 'Please select a destination or general inquiry topic.';

    if (!formData.message.trim()) {
      errors.message = 'Please enter your message or travel question.';
    } else if (formData.message.trim().length < 10) {
      errors.message =
        'Please provide at least 10 characters so our team can assist you.';
    } else {
      errors.message = undefined;
    }

    return !(
      errors.fullName ||
      errors.email ||
      errors.destination ||
      errors.message
    );
  };

  const handleSubmit = () => {
    if (!validate()) return;

    submittedInquiry.value = {
      fullName: formData.fullName,
      email: formData.email,
      destination: formData.destination,
      message: formData.message,
    };

    formData.fullName = '';
    formData.email = '';
    formData.destination = '';
    formData.message = '';
  };

  const resetSubmission = () => {
    submittedInquiry.value = null;
  };

  return {
    formData,
    errors,
    submittedInquiry,
    clearError,
    handleSubmit,
    resetSubmission,
  };
}
