import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, X } from 'lucide-react';
import {
  SITE_CONFIG,
  validateEnquiryForm,
} from '../config';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  course: '',
};

export default function AdmissionModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    setErrors({});
    setSubmitSuccess(false);
    setSubmitError('');

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitSuccess) {
      setSubmitSuccess(false);
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateEnquiryForm(formData, { requireCourse: true });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      const payload = new FormData();
      payload.append('access_key', SITE_CONFIG.web3forms.accessKey);
      payload.append(
        'subject',
        `New Admission Enquiry (${formData.course}) - ${SITE_CONFIG.brandName}`
      );
      payload.append('from_name', SITE_CONFIG.brandName);
      payload.append('name', formData.fullName.trim());
      payload.append('phone', formData.phone.trim());
      payload.append('course', formData.course);

      const response = await fetch(SITE_CONFIG.web3forms.endpoint, {
        method: 'POST',
        body: payload,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Unable to send your enquiry right now. Please try again.'
        );
      }

      setSubmitSuccess(true);
      setFormData(INITIAL_FORM);
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message
          ? error.message
          : 'Network error while sending your enquiry. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0B2A63]/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admission-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={handleClose}
          disabled={isSubmitting}
          aria-label="Close admission popup"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B2A63] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {submitSuccess ? (
          <div role="status" className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#16803C]/10 text-[#16803C]">
              <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
            </div>
            <h2
              id="admission-modal-title"
              className="mt-4 text-xl font-bold text-[#0B2A63] sm:text-2xl"
            >
              Enquiry Submitted Successfully!
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your admission enquiry has been sent to{' '}
              <span className="font-semibold text-[#0B2A63]">
                {SITE_CONFIG.web3forms.recipientEmail}
              </span>
              . Our team will contact you shortly.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-xl bg-[#0B2A63] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1265B5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5]"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => setSubmitSuccess(false)}
                className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2A63] transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5]"
              >
                Send Another
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="pr-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F7FAFE] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#16803C] ring-1 ring-slate-200/80">
                <span className="h-2 w-2 rounded-full bg-[#F5C518]" aria-hidden="true" />
                Admission Open
              </div>
              <h2
                id="admission-modal-title"
                className="mt-3 text-xl font-bold text-[#0B2A63] sm:text-2xl"
              >
                Apply for Admission
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Share your details and choose a course to send your enquiry by email.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="modal-fullName"
                  className="block text-sm font-semibold text-[#0B2A63]"
                >
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="modal-fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'modal-fullName-error' : undefined}
                  className={`mt-1.5 block w-full rounded-xl border px-4 py-2.5 text-base text-[#172B4D] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:bg-slate-50 ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#1265B5] focus:ring-[#1265B5]/20'
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="modal-fullName-error"
                    className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-sm font-semibold text-[#0B2A63]"
                >
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'modal-phone-error' : undefined}
                  className={`mt-1.5 block w-full rounded-xl border px-4 py-2.5 text-base text-[#172B4D] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 disabled:bg-slate-50 ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#1265B5] focus:ring-[#1265B5]/20'
                  }`}
                />
                {errors.phone && (
                  <p
                    id="modal-phone-error"
                    className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="modal-course"
                  className="block text-sm font-semibold text-[#0B2A63]"
                >
                  Which Course <span className="text-red-600">*</span>
                </label>
                <select
                  id="modal-course"
                  name="course"
                  required
                  value={formData.course}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.course)}
                  aria-describedby={errors.course ? 'modal-course-error' : undefined}
                  className={`mt-1.5 block w-full rounded-xl border bg-white px-4 py-2.5 text-base text-[#172B4D] transition-colors focus:outline-none focus:ring-2 disabled:bg-slate-50 ${
                    errors.course
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#1265B5] focus:ring-[#1265B5]/20'
                  }`}
                >
                  <option value="">Select a course</option>
                  {SITE_CONFIG.enquiryCourses.map((course) => (
                    <option key={course.value} value={course.value}>
                      {course.label}
                    </option>
                  ))}
                </select>
                {errors.course && (
                  <p
                    id="modal-course-error"
                    className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {errors.course}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#0B2A63] px-6 py-3 text-base font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#1265B5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1265B5] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    Sending Enquiry...
                  </>
                ) : (
                  <>
                    <Mail className="h-5 w-5" aria-hidden="true" />
                    Send Enquiry via Email
                  </>
                )}
              </button>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Could not send enquiry</p>
                      <p className="mt-0.5">{submitError}</p>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
