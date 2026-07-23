import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FiMail, FiSend, FiCheckCircle, FiUser, FiMessageSquare, FiMapPin, FiPhone } from 'react-icons/fi';
import { submitContact } from '../../../services/api';
import { FadeIn } from '../../animations/FadeIn';

export const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await submitContact(data);
      if (res.success) {
        setSubmitStatus({ type: 'success', message: res.message });
        reset();
      } else {
        setSubmitStatus({ type: 'error', message: res.message || 'Submission failed' });
      }
    } catch (err) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <FiMail className="w-4 h-4" />
              <span>Get In Touch</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Let's Build Something <span className="gradient-text">Extraordinary</span>.
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-secondary text-base sm:text-lg">
              Have a project requirement, architecture audit, or senior contract role? Send a message directly to my mailbox.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn direction="right">
              <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 border border-white/10">
                <h3 className="font-heading font-extrabold text-2xl text-primary">
                  Contact Coordinates
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <FiMail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-secondary uppercase tracking-wider">Email Address</div>
                      <a href="mailto:contact@venkatreddy.dev" className="text-primary hover:text-indigo-400 font-medium transition-colors">
                        contact@venkatreddy.dev
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      <FiMapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-secondary uppercase tracking-wider">Location</div>
                      <div className="text-primary font-medium">San Francisco, CA / Remote Worldwide</div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <FadeIn direction="left">
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
                      <FiUser className="w-3.5 h-3.5 text-indigo-400" />
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-primary placeholder:text-secondary/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
                    />
                    {errors.name && <p className="text-xs text-rose-400">{errors.name.message}</p>}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
                      <FiMail className="w-3.5 h-3.5 text-purple-400" />
                      Your Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. sarah@company.com"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email format' },
                      })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-primary placeholder:text-secondary/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
                    />
                    {errors.email && <p className="text-xs text-rose-400">{errors.email.message}</p>}
                  </div>

                  {/* Subject Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
                      <FiMessageSquare className="w-3.5 h-3.5 text-pink-400" />
                      Subject *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Senior Frontend Architecture Project"
                      {...register('subject', { required: 'Subject is required' })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-primary placeholder:text-secondary/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
                    />
                    {errors.subject && <p className="text-xs text-rose-400">{errors.subject.message}</p>}
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-secondary">
                      Project Details & Specs *
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Describe your project, timeline, and goals..."
                      {...register('message', { required: 'Message is required' })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-primary placeholder:text-secondary/50 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm resize-none"
                    />
                    {errors.message && <p className="text-xs text-rose-400">{errors.message.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Dispatching Message...</span>
                    ) : (
                      <>
                        <span>Send Transmission</span>
                        <FiSend className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {/* Submission Status Toast */}
                  {submitStatus && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                        submitStatus.type === 'success'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      <FiCheckCircle className="w-4 h-4 shrink-0" />
                      <span>{submitStatus.message}</span>
                    </motion.div>
                  )}
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};
