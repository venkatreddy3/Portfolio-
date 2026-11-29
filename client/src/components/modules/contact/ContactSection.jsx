import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FiMail, FiMapPin, FiSend, FiCheck, FiCopy, FiCheckCircle } from 'react-icons/fi';
import { submitContact } from '../../../services/api';
import { FadeIn } from '../../animations/FadeIn';
import { PROFILE } from '../../../data/profile';

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await submitContact(data);
      if (res.success) {
        setSubmitStatus({ type: 'success', message: res.message });
        reset();
      } else {
        setSubmitStatus({ type: 'error', message: res.message || 'Could not open email client.' });
      }
    } catch {
      setSubmitStatus({ type: 'error', message: 'Something went wrong. Please email directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-6">
          <FadeIn>
            <div className="space-y-3">
              <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
                10 // Contact
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight leading-tight">
                Let's build something <span className="font-editorial font-normal text-signal">useful</span>.
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Open to internships, full-time roles, and project work in AI/ML, Data Analytics, Salesforce, or Web/App development. Reach out by email or use the form.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="surface-card rounded-2xl p-5 space-y-4">
              <div className="space-y-1.5">
                <div className="text-[11px] font-mono-code text-subtle uppercase tracking-wider">
                  Direct Email
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-signal transition-colors break-all"
                  >
                    <FiMail className="w-4 h-4 text-signal shrink-0" />
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-muted text-xs font-mono-code text-muted hover:text-ink transition-colors shrink-0"
                  >
                    {copied ? (
                      <>
                        <FiCheck className="w-3.5 h-3.5 text-signal" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <FiCopy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-hairline space-y-1">
                <div className="text-[11px] font-mono-code text-subtle uppercase tracking-wider">
                  Location
                </div>
                <div className="inline-flex items-center gap-2 text-sm text-ink">
                  <FiMapPin className="w-4 h-4 text-signal shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-7">
          <FadeIn delay={0.12}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono-code text-muted uppercase">
                    Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3 rounded-xl surface-muted text-sm text-ink placeholder:text-subtle focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                  {errors.name && (
                    <p className="text-xs text-[var(--accent)]">{errors.name.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono-code text-muted uppercase">
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' },
                    })}
                    className="w-full px-4 py-3 rounded-xl surface-muted text-sm text-ink placeholder:text-subtle focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-[var(--accent)]">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono-code text-muted uppercase">
                  Subject *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Data Analyst Internship"
                  {...register('subject', { required: 'Subject is required' })}
                  className="w-full px-4 py-3 rounded-xl surface-muted text-sm text-ink placeholder:text-subtle focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
                {errors.subject && (
                  <p className="text-xs text-[var(--accent)]">{errors.subject.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono-code text-muted uppercase">
                  Message *
                </label>
                <textarea
                  rows={4}
                  placeholder="Share details about the opportunity or project..."
                  {...register('message', { required: 'Message is required' })}
                  className="w-full px-4 py-3 rounded-xl surface-muted text-sm text-ink placeholder:text-subtle focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-xs text-[var(--accent)]">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-signal text-sm font-semibold transition-all disabled:opacity-50"
              >
                <span>{isSubmitting ? 'Opening email...' : 'Send Message'}</span>
                <FiSend className="w-4 h-4" />
              </button>

              {submitStatus && (
                <div className="p-3.5 rounded-xl surface-muted border border-[var(--accent)] text-xs font-medium text-ink flex items-center gap-2">
                  <FiCheckCircle className="w-4 h-4 text-signal shrink-0" />
                  <span>{submitStatus.message}</span>
                </div>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
