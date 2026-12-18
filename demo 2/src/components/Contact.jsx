import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  formatAdmissionWhatsAppMessage,
} from '../config';
import WhatsAppIcon from './WhatsAppIcon';

export default function Contact({ preselectedCourse = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    course: preselectedCourse || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState('');

  useEffect(() => {
    if (preselectedCourse) {
      setFormData((prev) => ({ ...prev, course: preselectedCourse }));
      setErrors((prev) => ({ ...prev, course: '' }));
    }
  }, [preselectedCourse]);

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit WhatsApp or mobile number.';
    }

    if (!formData.course) {
      nextErrors.course = 'Please select a course or specialization.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submittedWhatsAppUrl) {
      setSubmittedWhatsAppUrl('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formattedMessage = formatAdmissionWhatsAppMessage(formData);
    const whatsappUrl = buildWhatsAppUrl(formattedMessage);
    setSubmittedWhatsAppUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="bg-[#F7FAFE] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#16803C] ring-1 ring-slate-200/80">
            <span className="h-2 w-2 rounded-full bg-[#F5C518]" aria-hidden="true" />
            Admissions &amp; Enquiries
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-[#0B2A63] sm:text-4xl">
            Contact &amp; Admission Enquiry
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F5C518]" aria-hidden="true" />
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Have questions about our courses or admissions? Submit your details to connect directly
            with our team on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Details */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5">
            <h3 className="text-xl font-bold text-[#0B2A63]">Get in Touch</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Reach out to {SITE_CONFIG.brandName} for course guidance, batch details, and
              admission enquiries.
            </p>

            <dl className="mt-7 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7FAFE] text-[#1265B5] ring-1 ring-slate-200/80">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#172B4D]">
                    <a
                      href={SITE_CONFIG.contact.primaryPhoneHref}
                      className="transition-colors hover:text-[#1265B5]"
                    >
                      +91 98765 43210
                    </a>
                    <span className="mx-1.5 text-slate-400">/</span>
                    <a
                      href={SITE_CONFIG.contact.secondaryPhoneHref}
                      className="transition-colors hover:text-[#1265B5]"
                    >
                      98300 12345
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7FAFE] text-[#1265B5] ring-1 ring-slate-200/80">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#172B4D]">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="break-all transition-colors hover:text-[#1265B5]"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7FAFE] text-[#1265B5] ring-1 ring-slate-200/80">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Website
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#172B4D]">
                    <a
                      href={SITE_CONFIG.contact.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#1265B5]"
                    >
                      {SITE_CONFIG.contact.website}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7FAFE] text-[#16803C] ring-1 ring-slate-200/80">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Location
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-[#172B4D]">
                    {SITE_CONFIG.contact.location}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 rounded-xl border border-[#16803C]/20 bg-[#16803C]/5 p-4">
              <p className="text-sm font-medium text-[#172B4D]">
                Prefer a quick chat? Message our admissions desk directly on WhatsApp.
              </p>
              <a
                href={buildWhatsAppUrl(SITE_CONFIG.defaultWhatsAppGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#16803C] transition-colors hover:text-[#126A31]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Open WhatsApp Chat
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Admission Enquiry Form */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-[#0B2A63]">Admission Enquiry Form</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Fill out the details below and send directly via WhatsApp.
                </p>
              </div>
              <span className="hidden rounded-full bg-[#F5C518]/20 px-3 py-1 text-xs font-bold text-[#0B2A63] sm:inline-block">
                Quick WhatsApp Submit
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-semibold text-[#0B2A63]"
                >
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  className={`mt-1.5 block w-full rounded-xl border px-4 py-3 text-base text-[#172B4D] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                      : 'border-slate-300 focus:border-[#1265B5] focus:ring-[#1265B5]/20'
                  }`}
                />
                {errors.fullName && (
                  <p
                    id="fullName-error"
                    className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#0B2A63]"
                  >
                    WhatsApp / Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`mt-1.5 block w-full rounded-xl border px-4 py-3 text-base text-[#172B4D] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-[#1265B5] focus:ring-[#1265B5]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="phone-error"
                      className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="course"
                    className="block text-sm font-semibold text-[#0B2A63]"
                  >
                    Course Interested In <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="course"
                    name="course"
                    required
                    value={formData.course}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.course)}
                    aria-describedby={errors.course ? 'course-error' : undefined}
                    className={`mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-[#172B4D] transition-colors focus:outline-none focus:ring-2 ${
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
                      id="course-error"
                      className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-600"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {errors.course}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#0B2A63]"
                >
                  Message <span className="text-xs font-normal text-slate-500">(Optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Share your educational background or questions about the course..."
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1.5 block w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-[#172B4D] placeholder:text-slate-400 transition-colors focus:border-[#1265B5] focus:outline-none focus:ring-2 focus:ring-[#1265B5]/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#16803C] px-6 py-3.5 text-base font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#126A31] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16803C] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Submit Enquiry on WhatsApp
              </button>

              {submittedWhatsAppUrl && (
                <div
                  role="status"
                  className="rounded-xl border border-[#16803C]/30 bg-[#16803C]/5 p-4 text-sm text-[#172B4D]"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#16803C]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#0B2A63]">
                        Your WhatsApp enquiry is ready to send.
                      </p>
                      <p className="mt-1 text-slate-600">
                        WhatsApp should open in a new tab with your pre-filled message. If it did
                        not open automatically, click below:
                      </p>
                      <a
                        href={submittedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-2 rounded-lg bg-[#16803C] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#126A31]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Open WhatsApp Message
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
