'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolioData';
import { Project } from '@/types/portfolio';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { useTheme } from '@/context/ThemeContext';

type FolderVariant = 'ink' | 'paper' | 'charcoal' | 'stone';

interface FolderStyleMeta {
  indexNum: string;
  variant: FolderVariant;
  tiltDir: 'left' | 'right';
}

const FOLDER_META: Record<string, FolderStyleMeta> = {
  'brikup-website': {
    indexNum: '01',
    variant: 'ink',
    tiltDir: 'left',
  },
  'provider-dashboard': {
    indexNum: '02',
    variant: 'paper',
    tiltDir: 'right',
  },
  'brikup-app': {
    indexNum: '03',
    variant: 'charcoal',
    tiltDir: 'left',
  },
  'cravio-food-app': {
    indexNum: '04',
    variant: 'stone',
    tiltDir: 'right',
  },
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { playClick } = useTheme();

  const handleOpenDetails = (project: Project) => {
    playClick?.(580);
    setSelectedProject(project);
  };

  return (
    <section className="section folder-projects-section" id="projects">
      <div className="container">
        {/* Section Header */}
        <div className="section-header folder-section-header">
          <h2 className="section-title">
            Featured <span className="text-gradient">Projects</span>
          </h2>

          <p className="section-subtitle">
            Hover any folder to reveal the architecture preview, or click to explore full system highlights and live deployments.
          </p>
        </div>

        {/* Single-Line Folder Cards Showcase */}
        <div className="folder-cards-grid" id="projects-grid">
          {portfolioData.projects.map((project, idx) => {
            const fallbackVariants: FolderVariant[] = ['ink', 'paper', 'charcoal', 'stone'];
            const meta = FOLDER_META[project.id] || {
              indexNum: (idx + 1).toString().padStart(2, '0'),
              variant: fallbackVariants[idx % fallbackVariants.length],
              tiltDir: idx % 2 === 0 ? 'left' : 'right',
            };

            const shortTitle = project.title.includes(' - ')
              ? project.title.split(' - ')[0].trim()
              : project.title;

            const gradId = `folder-grad-${project.id}`;

            return (
              <article
                key={project.id}
                className={`folder-card variant-${meta.variant} tilt-${meta.tiltDir}`}
                onClick={() => handleOpenDetails(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenDetails(project);
                  }
                }}
                aria-label={`Open ${shortTitle} project details`}
              >
                {/* Back Pocket Atmospheric Backdrop */}
                <div className="folder-pocket-backdrop" aria-hidden="true" />

                {/* Floating Project Image Sheet Inside Folder Pocket */}
                <div className="folder-preview-sheet">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={520}
                    height={360}
                    className="folder-preview-img"
                  />
                  <div className="folder-preview-glaze" aria-hidden="true" />
                </div>

                {/* Sliding Front Folder Tab & Curved Flap */}
                <div className="folder-flap-layer" aria-hidden="true">
                  <svg
                    className="folder-flap-svg"
                    viewBox="0 0 300 280"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" className="folder-grad-start" />
                        <stop offset="100%" className="folder-grad-end" />
                      </linearGradient>
                    </defs>

                    {/* Filled Folder Silhouette with Curved Left Tab + S-Ramp */}
                    <path
                      d="M 0,24 Q 0,0 24,0 L 116,0 C 138,0 144,34 168,34 L 278,34 Q 300,34 300,56 L 300,280 L 0,280 Z"
                      fill={`url(#${gradId})`}
                    />

                    {/* Crisp Top Edge Highlight Line Tracing Folder Contour */}
                    <path
                      d="M 0,24 Q 0,0 24,0 L 116,0 C 138,0 144,34 168,34 L 278,34 Q 300,34 300,56"
                      fill="none"
                      className="folder-contour-stroke"
                      strokeWidth="1.5"
                    />
                  </svg>

                  {/* Raised Tab Index Number (01, 02, 03, 04) */}
                  <span className="folder-index-number">{meta.indexNum}</span>
                </div>

                {/* Anchored Bottom Text & Action Bar */}
                <div className="folder-card-content">
                  <h3 className="folder-card-title">{shortTitle}</h3>
                  <p className="folder-card-desc">{project.description}</p>

                  <div className="folder-card-footer">
                    <span className="folder-tech-summary">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </span>

                    <div className="folder-card-actions" onClick={(e) => e.stopPropagation()}>
                      {project.caseStudyUrl && (
                        <a
                          href={project.caseStudyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="folder-mini-link"
                          title="Behance Case Study"
                          aria-label={`${shortTitle} Behance Case Study`}
                          onClick={() => playClick?.(460)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 13, height: 13 }}>
                            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                          </svg>
                        </a>
                      )}

                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="folder-mini-link"
                          title="Visit Live Site"
                          aria-label={`${shortTitle} Live Site`}
                          onClick={() => playClick?.(460)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 13, height: 13 }}>
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                        </a>
                      )}

                      {project.githubUrl && project.githubUrl !== '#' && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="folder-mini-link"
                          title="GitHub Source"
                          aria-label={`${shortTitle} GitHub Source`}
                          onClick={() => playClick?.(460)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 13, height: 13 }}>
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                          </svg>
                        </a>
                      )}

                      <button
                        type="button"
                        className="folder-arrow-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDetails(project);
                        }}
                        aria-label={`Inspect ${shortTitle}`}
                        title="Open Project Details"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
                          <line x1="7" y1="17" x2="17" y2="7" />
                          <polyline points="7 7 17 7 17 17" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Detailed Project Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
