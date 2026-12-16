'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { CONTACT, SITE, WHATSAPP_URL } from '@/lib/constants';

interface FormState {
  name: string;
  phone: string;
  email: string;
  interest: string;
}

type FieldErrors = Partial<Record<'name' | 'phone' | 'email', string>>;

const EMPTY: FormState = { name: '', phone: '', email: '', interest: '' };
const PHONE_RE = /^[+]?[\d\s-]{8,15}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = 'Full name is required';

  if (!form.phone.trim()) errors.phone = 'Phone number is required';
  else if (!PHONE_RE.test(form.phone.trim())) errors.phone = 'Enter a valid phone number (e.g. +91 99 98 906 506)';

  if (!form.email.trim()) errors.email = 'Email address is required';
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid email address';

  return errors;
}

/**
 * Private consultation enquiry form.
 * Posts to /api/enquire (which forwards to the sales desk's Google Form).
 */
export default function EnquirySection() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);

  /* Move focus to the confirmation so screen-reader and keyboard users hear it */
  useEffect(() => {
    if (submitted) thanksRef.current?.focus();
  }, [submitted]);

  const update = (field: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (field in errors) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (isSubmitting) return; // guard against double submits

    const found = validate(form);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof FieldErrors)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#enquiry-${firstInvalid}`)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          interest: form.interest.trim(),
        }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setForm(EMPTY);
        setErrors({});
        setSubmitted(true);
      } else {
        throw new Error(
          data?.error ||
            'Unable to submit enquiry at this time. Please try again or contact our private sales desk directly.'
        );
      }
    } catch (err: unknown) {
      console.error('Enquiry submission error:', err);
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit enquiry. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="enquire" data-section="enquiry" aria-labelledby="enquire-heading" className="section-padding bg-background">
      <div className="content-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-lift)] border border-[#E0D8CC]">
          {/* Sales desk panel */}
          <aside className="lg:col-span-5 bg-atmosphere text-white p-8 sm:p-12 flex flex-col justify-between gap-12">
            <div>
              <span className="eyebrow eyebrow-light mb-5">Private Consultation</span>
              <h2 id="enquire-heading" className="heading-editorial text-4xl md:text-5xl text-white">
                Begin Your <span className="italic text-[#E6CFA8]">Journey</span>
              </h2>
              <p className="mt-5 text-white/75 font-light leading-relaxed max-w-sm">
                Connect with our private sales desk for an exclusive consultation and a private viewing of the
                residences.
              </p>
            </div>

            <ul className="space-y-3">
              <ContactRow href={`tel:${CONTACT.phone}`} label="Call the sales desk" value={CONTACT.phoneDisplay} icon="phone" />
              <ContactRow href={WHATSAPP_URL} label="WhatsApp concierge" value="Chat with us" icon="chat" external />
              <ContactRow href={`mailto:${CONTACT.email}`} label="Email" value={CONTACT.email} icon="mail" />
            </ul>

            <p className="text-[10px] tracking-[0.2em] uppercase text-white/55">
              {SITE.status} · RERA {SITE.rera}
            </p>
          </aside>

          {/* Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10" role="status">
                <span className="w-16 h-16 rounded-full bg-[#C09A6B]/15 text-accent-ink flex items-center justify-center mb-8">
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                <h3 ref={thanksRef} tabIndex={-1} className="heading-editorial text-3xl md:text-4xl mb-4 outline-none">
                  Thank You
                </h3>
                <p className="text-muted max-w-md leading-relaxed">
                  Thank you. Our private sales desk will be in touch shortly.
                </p>
                <button type="button" onClick={() => setSubmitted(false)} className="btn btn-outline mt-10">
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby="enquiry-required-note">
                <p id="enquiry-required-note" className="text-xs text-muted mb-8">
                  Fields marked <span aria-hidden="true">*</span>
                  <span className="sr-only">with an asterisk</span> are required.
                </p>

                {submitError && (
                  <div role="alert" className="mb-8 p-4 rounded-[var(--radius-sm)] bg-red-50 border border-red-200 text-red-800 text-sm">
                    {submitError}{' '}
                    <a href={`tel:${CONTACT.phone}`} className="underline underline-offset-2 font-medium">
                      Call {CONTACT.phoneDisplay}
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                  <Field id="name" label="Full Name" required error={errors.name} className="sm:col-span-2">
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className={inputClass(!!errors.name)}
                      placeholder="Your name"
                      disabled={isSubmitting}
                      required
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    />
                  </Field>

                  <Field id="phone" label="Phone Number" required error={errors.phone}>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className={inputClass(!!errors.phone)}
                      placeholder="+91 99 98 906 506"
                      disabled={isSubmitting}
                      required
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                    />
                  </Field>

                  <Field id="email" label="Email Address" required error={errors.email}>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className={inputClass(!!errors.email)}
                      placeholder="your@email.com"
                      disabled={isSubmitting}
                      required
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                    />
                  </Field>

                  <Field id="interest" label="Interest / Requirement" className="sm:col-span-2">
                    <textarea
                      id="enquiry-interest"
                      name="interest"
                      value={form.interest}
                      onChange={(e) => update('interest', e.target.value)}
                      rows={3}
                      maxLength={1000}
                      className={`${inputClass(false)} resize-none`}
                      placeholder="Tell us about your requirements"
                      disabled={isSubmitting}
                    />
                  </Field>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full mt-10 !py-5">
                  {isSubmitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-[#1A1A1A]/30 border-t-[#1A1A1A] rounded-full animate-spin" aria-hidden="true" />
                      <span>Submitting…</span>
                    </>
                  ) : (
                    <>
                      Request a Callback
                      <svg className="btn-arrow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                      </svg>
                    </>
                  )}
                </button>
                <p className="mt-4 text-xs text-muted text-center">
                  Your details are shared only with the {SITE.name} sales desk.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function inputClass(invalid: boolean) {
  return `peer w-full bg-transparent border-0 border-b px-0 py-3 text-base text-foreground placeholder:text-[#9A9286] focus:outline-none focus:ring-0 transition-colors disabled:opacity-60 ${
    invalid ? 'border-red-600 focus:border-red-600' : 'border-[#D6CCBC] focus:border-[#1A1A1A]'
  }`;
}

function Field({
  id,
  label,
  required,
  error,
  className = '',
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`enquiry-${id}`} className="text-metadata block mb-1">
        {label}
        {required && (
          <span className="text-accent-ink" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`enquiry-${id}-error`} className="text-xs text-red-700 mt-2 flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

function ContactRow({
  href,
  label,
  value,
  icon,
  external,
}: {
  href: string;
  label: string;
  value: string;
  icon: 'phone' | 'chat' | 'mail';
  external?: boolean;
}) {
  const paths = {
    phone:
      'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
    chat: 'M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z',
    mail: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
  };
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex items-center gap-4 p-4 rounded-[var(--radius-md)] glass hover:bg-white/15 transition-colors"
      >
        <span className="w-10 h-10 rounded-full bg-[#C09A6B] text-[#1A1A1A] flex items-center justify-center shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d={paths[icon]} />
          </svg>
        </span>
        <span className="flex flex-col min-w-0">
          <span className="text-[10px] tracking-[0.2em] uppercase text-white/60">{label}</span>
          <span className="text-white truncate">{value}</span>
        </span>
        <svg className="w-4 h-4 ml-auto text-white/50 transition-transform duration-500 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </a>
    </li>
  );
}
