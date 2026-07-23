import React from 'react';
import { FiBookOpen, FiArrowUpRight, FiCalendar } from 'react-icons/fi';
import { FadeIn } from '../../animations/FadeIn';

const BLOG_DATA = [
  {
    title: 'Optimizing React 19 Hydration Latency',
    excerpt: 'Deep dive into concurrent render scheduling, hydration path skips, and dynamic React Server Actions optimization.',
    date: 'July 15, 2026',
    readTime: '6 min read',
    tags: ['React 19', 'Performance', 'Web Vitals'],
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Designing Zero-Jitter GSAP Pinning with Lenis Scroll',
    excerpt: 'Technical guide to integrating smooth scroll physics directly into GSAP ScrollTrigger render loops.',
    date: 'June 28, 2026',
    readTime: '8 min read',
    tags: ['GSAP', 'Lenis', 'Animations'],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Microservices Communication: gRPC vs WebSockets',
    excerpt: 'Detailed benchmark analyzing latency, throughput overhead, and scalability bottlenecks under heavy concurrent load.',
    date: 'May 12, 2026',
    readTime: '10 min read',
    tags: ['Node.js', 'Distributed Systems', 'gRPC'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop',
  },
];

export const BlogsSection = () => {
  return (
    <section id="blogs" className="py-24 relative overflow-hidden bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <FiBookOpen className="w-4 h-4" />
              <span>Engineering Insights & Articles</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-primary tracking-tight">
              Technical <span className="gradient-text">Publications</span>.
            </h2>
          </FadeIn>
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_DATA.map((post, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="glass-panel glass-panel-hover rounded-3xl overflow-hidden flex flex-col justify-between h-full border border-white/10">
                <div>
                  {/* Blog Image */}
                  <div className="h-48 w-full overflow-hidden bg-black/20">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center justify-between text-xs text-secondary font-semibold font-mono">
                      <span className="flex items-center gap-1">
                        <FiCalendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="font-heading font-extrabold text-xl text-primary leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-secondary line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer Tag list */}
                <div className="p-6 pt-0 border-t border-white/5 mt-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-semibold text-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400 hover:bg-indigo-500/30 transition-colors"
                    aria-label="Read full article"
                  >
                    <FiArrowUpRight className="w-4 h-4" />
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
