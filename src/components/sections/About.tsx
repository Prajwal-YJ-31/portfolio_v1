'use client';

import React, { useState } from 'react';
import { portfolioData } from '@/data/portfolioData';
import { useTheme } from '@/context/ThemeContext';

type DisciplineKey = 'design' | 'engineering' | 'systems';

interface DisciplineLens {
  key: DisciplineKey;
  label: string;
  headline: string;
  summary: string;
  tools: string[];
}

const DISCIPLINE_LENSES: DisciplineLens[] = [
  {
    key: 'design',
    label: 'Design Craft',
    headline: 'Human-centered systems before a single line of code.',
    summary:
      'Translating complex user workflows into clear wireframes, scalable Figma component tokens, and responsive layouts with tactile micro-interactions.',
    tools: ['Figma', 'Design Systems', 'Prototyping', 'Accessibility'],
  },
  {
    key: 'engineering',
    label: 'Full-Stack Code',
    headline: 'Strict typing, fast rendering, and maintainable APIs.',
    summary:
      'Building reactive interfaces with Next.js and TypeScript backed by clean Node.js, Python, and PostgreSQL architectures engineered for resilience.',
    tools: ['Next.js', 'TypeScript', 'React', 'Node.js & PostgreSQL'],
  },
  {
    key: 'systems',
    label: 'AI & Cloud',
    headline: 'Production tooling & intelligent agent orchestration.',
    summary:
      'Integrating LLM workflows, containerized deployments, and automated CI/CD pipelines so products scale cleanly from prototype to production.',
    tools: ['LLMs & LangChain', 'Docker', 'AWS & Vercel', 'FastAPI'],
  },
];

const PRINCIPLES = [
  {
    num: '01',
    title: 'Clean Code',
    desc: 'Modular, self-documenting code with rigorous typing and architectural integrity.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Performance',
    desc: 'Fast load times, minimal bundles, and optimized database indexing & caching.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Modern UX',
    desc: 'Fluid micro-interactions, responsive accessibility, and cohesive design systems.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Continuous Growth',
    desc: 'Constantly exploring cutting-edge tools, AI integrations, and cloud architectures.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 6v6l4 2"></path>
      </svg>
    ),
  },
];

export const About: React.FC = () => {
  const { profile } = portfolioData;
  const { playClick } = useTheme();
  const [activeLens, setActiveLens] = useState<DisciplineKey>('design');

  const currentLens =
    DISCIPLINE_LENSES.find((l) => l.key === activeLens) || DISCIPLINE_LENSES[0];

  const handleLensChange = (key: DisciplineKey) => {
    playClick?.(500);
    setActiveLens(key);
  };

  return (
    <section className="section about-editorial-section" id="about">
      <div className="container">
        {/* Editorial Split Header */}
        <div className="about-editorial-header">
          <div className="about-header-left">
            <span className="about-eyebrow">01 // BACKGROUND &amp; PHILOSOPHY</span>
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
          {/* Left Tile: Manifesto + Story + Interactive Discipline Lens */}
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

            {/* Interactive Workflow Lens Tabs */}
            <div className="about-lens-box">
              <div
                className="about-lens-tabs"
                role="tablist"
                aria-label="Core discipline focus"
              >
                {DISCIPLINE_LENSES.map((lens) => (
                  <button
                    key={lens.key}
                    type="button"
                    role="tab"
                    aria-selected={activeLens === lens.key}
                    className={`about-lens-btn ${
                      activeLens === lens.key ? 'is-active' : ''
                    }`}
                    onClick={() => handleLensChange(lens.key)}
                  >
                    {lens.label}
                  </button>
                ))}
              </div>

              <div className="about-lens-body" role="tabpanel">
                <h3 className="about-lens-headline">{currentLens.headline}</h3>
                <p className="about-lens-summary">{currentLens.summary}</p>
                <div className="about-lens-tools">
                  {currentLens.tools.map((tool) => (
                    <span key={tool} className="about-lens-pill">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Tile: Key Stats + Editorial Dossier Specs */}
          <div className="about-bento-card about-dossier-tile">
            <div className="dossier-stats-grid">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="dossier-stat-box">
                  <div className="dossier-stat-value">
                    {stat.number}
                    <span className="dossier-stat-suffix">{stat.suffix}</span>
                  </div>
                  <div className="dossier-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="dossier-specs-divider" />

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
