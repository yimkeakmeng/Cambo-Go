'use client';

import {FormEvent, useCallback, useEffect, useState} from 'react';
import {ContactInquiry} from '@/types/destination';

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  destination?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useContactForm(initialDestination = '') {
  const [formData, setFormData] = useState<ContactInquiry>({
    fullName: '',
    email: '',
    destination: initialDestination,
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<ContactInquiry | null>(null);

  useEffect(() => {
    if (initialDestination) {
      setFormData((prev) => ({...prev, destination: initialDestination}));
      setSubmittedInquiry(null);
    }
  }, [initialDestination]);

  const updateField = useCallback(
    <K extends keyof ContactInquiry>(field: K, value: ContactInquiry[K]) => {
      setFormData((prev) => ({...prev, [field]: value}));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        return {...prev, [field]: undefined};
      });
    },
    [],
  );

  const validate = useCallback((): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email =
        'Please enter a valid email address (e.g., name@example.com).';
    }

    if (!formData.destination.trim()) {
      nextErrors.destination =
        'Please select a destination or general inquiry topic.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter your message or travel question.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message =
        'Please provide at least 10 characters so our team can assist you.';
    }

    return nextErrors;
  }, [formData]);

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const validationErrors = validate();

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      setErrors({});
      setSubmittedInquiry({...formData});
      setFormData({
        fullName: '',
        email: '',
        destination: '',
        message: '',
      });
    },
    [formData, validate],
  );

  const resetSubmission = useCallback(() => {
    setSubmittedInquiry(null);
  }, []);

  return {
    formData,
    errors,
    submittedInquiry,
    updateField,
    handleSubmit,
    resetSubmission,
  };
}
