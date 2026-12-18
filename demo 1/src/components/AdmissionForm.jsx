import { useRef, useState } from 'react';
import { m } from 'motion/react';
import { AlertCircle, MessageCircle } from 'lucide-react';
import { getWhatsAppHref } from '../config/config.js';
import { ADMISSION_CONTENT } from '../data/content.js';
import { useScrollAnimation } from '../hooks/useScrollAnimation.js';

const INITIAL_FORM_DATA = {
  fullName: '',
  mobile: '',
  course: '',
  stream: '',
  interest: '',
  message: '',
};

const MOBILE_PATTERN = /^[6-9]\d{9}$/;

export function buildAdmissionWhatsAppMessage(formData) {
  const lines = [
    'Hello Bengal Career Bridge, I want to apply for admission.',
    '',
    `Name: ${formData.fullName.trim()}`,
    `Mobile: ${formData.mobile.trim()}`,
    `Course: ${formData.course}`,
    `Stream: ${formData.stream}`,
  ];

  if (formData.interest) {
    lines.push(`Interest: ${formData.interest}`);
  }

  if (formData.message.trim()) {
    lines.push(`Message: ${formData.message.trim()}`);
  }

  return lines.join('\n');
}

export function validateAdmissionForm(formData) {
  const errors = {};

  if (!formData.fullName.trim()) {
    errors.fullName = ADMISSION_CONTENT.validation.fullNameRequired;
  }

  const trimmedMobile = formData.mobile.trim();
  if (!trimmedMobile) {
    errors.mobile = ADMISSION_CONTENT.validation.mobileRequired;
  } else if (!MOBILE_PATTERN.test(trimmedMobile)) {
    errors.mobile = ADMISSION_CONTENT.validation.mobileInvalid;
  }

  if (!formData.course) {
    errors.course = ADMISSION_CONTENT.validation.courseRequired;
  }

  if (!formData.stream) {
    errors.stream = ADMISSION_CONTENT.validation.streamRequired;
  }

  return errors;
}

export function AdmissionForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const fieldRefs = useRef({});
  const { buttonMotion } = useScrollAnimation();

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextFormData = { ...formData, [name]: value };
    setFormData(nextFormData);

    if (errors[name]) {
      const updatedErrors = validateAdmissionForm(nextFormData);
      setErrors((prev) => {
        const next = { ...prev };
        if (updatedErrors[name]) {
          next[name] = updatedErrors[name];
        } else {
          delete next[name];
        }
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateAdmissionForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = ['fullName', 'mobile', 'course', 'stream'].find(
        (key) => validationErrors[key]
      );
      if (firstErrorField && fieldRefs.current[firstErrorField]) {
        fieldRefs.current[firstErrorField].focus();
      }
      return;
    }

    setErrors({});
    const message = buildAdmissionWhatsAppMessage(formData);
    window.location.href = getWhatsAppHref(message);
  };

  const getInputClasses = (hasError) =>
    `w-full min-h-[46px] rounded-lg px-4 py-2.5 text-base text-navy bg-surface border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
      hasError
        ? 'border-2 border-navy bg-light'
        : 'border-navy/20 hover:border-navy/40'
    }`;

  return (
    <div className="bg-surface rounded-2xl border border-navy/10 p-6 sm:p-8 lg:p-10 shadow-xs">
      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
        {ADMISSION_CONTENT.heading}
      </h2>
      <p className="mt-2 text-base text-body">{ADMISSION_CONTENT.subtitle}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            {ADMISSION_CONTENT.fields.fullName.label}{' '}
            <span aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.fullName = el;
            }}
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder={ADMISSION_CONTENT.fields.fullName.placeholder}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={getInputClasses(Boolean(errors.fullName))}
          />
          {errors.fullName ? (
            <p
              id="fullName-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-navy"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            {ADMISSION_CONTENT.fields.mobile.label}{' '}
            <span aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.mobile = el;
            }}
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel-national"
            required
            value={formData.mobile}
            onChange={handleChange}
            placeholder={ADMISSION_CONTENT.fields.mobile.placeholder}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'mobile-error' : undefined}
            className={getInputClasses(Boolean(errors.mobile))}
          />
          {errors.mobile ? (
            <p
              id="mobile-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-navy"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.mobile}</span>
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="course"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              {ADMISSION_CONTENT.fields.course.label}{' '}
              <span aria-hidden="true">*</span>
            </label>
            <select
              ref={(el) => {
                fieldRefs.current.course = el;
              }}
              id="course"
              name="course"
              required
              value={formData.course}
              onChange={handleChange}
              aria-invalid={Boolean(errors.course)}
              aria-describedby={errors.course ? 'course-error' : undefined}
              className={getInputClasses(Boolean(errors.course))}
            >
              <option value="">
                {ADMISSION_CONTENT.fields.course.placeholder}
              </option>
              {ADMISSION_CONTENT.fields.course.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.course ? (
              <p
                id="course-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-navy"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errors.course}</span>
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="stream"
              className="block text-sm font-semibold text-navy mb-1.5"
            >
              {ADMISSION_CONTENT.fields.stream.label}{' '}
              <span aria-hidden="true">*</span>
            </label>
            <select
              ref={(el) => {
                fieldRefs.current.stream = el;
              }}
              id="stream"
              name="stream"
              required
              value={formData.stream}
              onChange={handleChange}
              aria-invalid={Boolean(errors.stream)}
              aria-describedby={errors.stream ? 'stream-error' : undefined}
              className={getInputClasses(Boolean(errors.stream))}
            >
              <option value="">
                {ADMISSION_CONTENT.fields.stream.placeholder}
              </option>
              {ADMISSION_CONTENT.fields.stream.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.stream ? (
              <p
                id="stream-error"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-navy"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errors.stream}</span>
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="interest"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            {ADMISSION_CONTENT.fields.interest.label}
          </label>
          <select
            id="interest"
            name="interest"
            value={formData.interest}
            onChange={handleChange}
            className={getInputClasses(false)}
          >
            <option value="">
              {ADMISSION_CONTENT.fields.interest.placeholder}
            </option>
            {ADMISSION_CONTENT.fields.interest.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            {ADMISSION_CONTENT.fields.message.label}
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder={ADMISSION_CONTENT.fields.message.placeholder}
            className="w-full rounded-lg px-4 py-2.5 text-base text-navy bg-surface border border-navy/20 hover:border-navy/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          />
        </div>

        <div>
          <m.button
            type="submit"
            {...buttonMotion}
            className="w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 rounded-lg bg-green text-surface font-semibold text-base shadow-xs hover:opacity-95 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{ADMISSION_CONTENT.submitLabel}</span>
          </m.button>
          <p className="mt-2.5 text-center text-sm font-medium text-body">
            {ADMISSION_CONTENT.submitNote}
          </p>
        </div>
      </form>
    </div>
  );
}
