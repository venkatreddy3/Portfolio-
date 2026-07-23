import React from 'react';
import { FiAward, FiExternalLink, FiShield } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

const CERT_DATA = [
  {
    title: 'AWS Certified Solutions Architect – Professional',
    issuer: 'Amazon Web Services',
    date: '2025',
    verifyUrl: 'https://aws.amazon.com',
    credentialId: 'AWS-SAP-8902',
  },
  {
    title: 'Google Cloud Certified Professional Cloud Architect',
    issuer: 'Google Cloud Platform',
    date: '2024',
    verifyUrl: 'https://cloud.google.com',
    credentialId: 'GCP-PCA-4512',
  },
  {
    title: 'Meta Certified Lead Frontend Developer',
    issuer: 'Meta / Coursera',
    date: '2024',
    verifyUrl: 'https://coursera.org',
    credentialId: 'META-LFD-7762',
  },
];

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs font-bold uppercase tracking-wider text-pink-400">
              <FiShield className="w-4 h-4" />
              <span>Verified Qualifications</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Certifications & <span className="gradient-text">Credentials</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {CERT_DATA.map((cert, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="glass-panel p-6 rounded-3xl border border-white/10 glass-panel-hover flex flex-col justify-between space-y-4 h-full">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      <FiAward className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-secondary font-semibold font-mono bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                      {cert.date}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-lg text-primary tracking-tight leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-secondary font-semibold mt-1">{cert.issuer}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10 text-[11px] font-mono">
                  <span className="text-secondary">ID: {cert.credentialId}</span>
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 font-bold transition-colors"
                  >
                    <span>Verify Credential</span>
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
