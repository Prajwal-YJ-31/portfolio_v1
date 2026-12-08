'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolioData';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Design to Production',
    desc: 'Bridging Figma wireframes and design systems directly into responsive Next.js, React, and TypeScript builds.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Client-First Freelancing',
    desc: 'Shaped by independent freelance work—translating small-business goals into tailored, reliable web products.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Production Pipelines',
    desc: 'Engineering full-stack applications and collaborating on codebase workflows at Brikup Tech.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
  },
  {
    num: '04',
    title: 'CS Foundations & AI',
    desc: 'Grounded in B.E. Computer Science & Engineering from Sambhram Institute, expanding into cloud and AI workflows.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
        <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
      </svg>
    ),
  },
];

export const About: React.FC = () => {
  const { profile } = portfolioData;

  return (
    <section className="section about-editorial-section" id="about">
      <div className="container">
        {/* Editorial Split Header */}
        <div className="about-editorial-header">
          <div className="about-header-left">
            <span className="about-eyebrow">BACKGROUND &amp; PHILOSOPHY</span>
            <h2 className="about-display-heading">
              Engineering with{' '}
              <span className="about-serif-accent">Purpose &amp; Craft</span>
            </h2>
          </div>

          <div className="about-header-right">
            <p className="about-header-intro">
              Bridging design intuition with production engineering in{' '}
              <strong>{profile.location}</strong>—transforming complex ideas
              into resilient, intuitive digital products.
            </p>
            <div className="about-status-chip">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>
          </div>
        </div>

        {/* Main Bento Grid */}
        <div className="about-bento-grid">
          {/* Left Tile: Manifesto + Bio */}
          <div className="about-bento-card about-manifesto-tile">
            <div className="manifesto-quote-wrap">
              <span className="manifesto-quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="manifesto-quote">
                Great software balances elegant architecture behind the scenes
                with intuitive, delightful interactions on the glass.
              </blockquote>
            </div>

            <div className="about-bio-copy">
              <p>
                {profile.bioDescription}
              </p>
            </div>
          </div>

          {/* Right Tile: Profile Snapshot */}
          <div className="about-bento-card about-dossier-tile">
            <div className="dossier-specs-block">
              <div className="dossier-specs-title">PROFILE SNAPSHOT</div>
              <div className="dossier-specs-list">
                {profile.quickFacts.map((fact) => (
                  <div key={fact.label} className="dossier-spec-row">
                    <span className="dossier-spec-key">{fact.label}</span>
                    <span className="dossier-spec-val">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: 4 Numbered Engineering Principles */}
        <div className="about-principles-strip">
          {PRINCIPLES.map((item) => (
            <div key={item.num} className="about-principle-card">
              <div className="principle-card-top">
                <span className="principle-num">{item.num}</span>
                <div className="principle-icon-box">{item.icon}</div>
              </div>
              <h3 className="principle-card-title">{item.title}</h3>
              <p className="principle-card-desc">{item.desc}</p>
              <span className="principle-accent-bar" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
