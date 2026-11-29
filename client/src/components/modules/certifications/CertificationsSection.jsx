import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';
import { CERTIFICATIONS } from '../../../data/profile';

const getMonogram = (issuer) =>
  issuer
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-20 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <FadeIn>
          <div className="space-y-2">
            <span className="text-xs font-mono-code uppercase tracking-widest text-signal">
              07 // Verified
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
              Certifications &amp; <span className="font-editorial font-normal text-signal">Credentials</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATIONS.map((cert, idx) => (
            <FadeIn
              key={idx}
              delay={0.06 * idx}
              className={cert.credentialId ? 'sm:col-span-2 lg:col-span-1' : ''}
            >
              <div className="surface-interactive rounded-2xl p-6 h-full flex flex-col justify-between gap-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-11 h-11 chamfer-card bg-signal font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                    {getMonogram(cert.issuer)}
                  </span>
                  {cert.date && (
                    <span className="px-2.5 py-1 rounded-full bg-lime-badge text-[10px] font-mono-code font-semibold">
                      {cert.date}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg text-ink leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-muted">{cert.issuer}</p>
                </div>

                {(cert.credentialId || cert.verifyUrl) && (
                  <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2 text-[11px] font-mono-code">
                    {cert.credentialId && (
                      <span className="text-subtle">ID: {cert.credentialId}</span>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-signal hover:underline"
                      >
                        <span>Verify</span>
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
