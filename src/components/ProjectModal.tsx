import { useEffect, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeLayerId, setActiveLayerId] = useState<string>('');

  useEffect(() => {
    if (!project) return;
    if (project.diagramLayers && project.diagramLayers.length > 0) {
      setActiveLayerId(project.diagramLayers[0].id);
    } else {
      setActiveLayerId('');
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeLayer = project.diagramLayers?.find((l) => l.id === activeLayerId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-slate-200 bg-white/95 backdrop-blur px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 font-mono tabular-nums">
              <span>{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.company}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-[#1D4ED8] font-medium">{project.architecture}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-8 sm:py-8 space-y-8">
          <section className="space-y-2.5">
            <h3 className="text-sm font-semibold text-slate-900">Overview &amp; Scope</h3>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-3xl">{project.scope}</p>
          </section>

          {project.diagramType && project.diagramLayers && (
            <section className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                <h3 className="text-sm font-semibold text-slate-900">System Architecture</h3>
                <span className="text-xs text-slate-500">Select a layer to inspect responsibilities</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <ArchitectureDiagram
                    system={project.diagramType}
                    layers={project.diagramLayers}
                    activeLayerId={activeLayerId}
                    onSelectLayer={setActiveLayerId}
                  />
                </div>
                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6 space-y-3">
                  {activeLayer && (
                    <>
                      <div>
                        <div className="font-mono text-xs text-[#1D4ED8] font-medium">
                          {activeLayer.label}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 mt-0.5">
                          {activeLayer.sublabel}
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-600">{activeLayer.summary}</p>
                      <div className="text-xs text-slate-500 leading-relaxed pt-1">
                        {activeLayer.technologies.join(' · ')}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </section>
          )}

          <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2 border-t border-slate-200">
            <div className="md:col-span-8 space-y-3">
              <h3 className="text-sm font-semibold text-slate-900">Key Engineering Contributions</h3>
              <ul className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-700"
                  >
                    <span className="font-mono text-xs text-slate-400 tabular-nums pt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Technologies Used</h3>
                <p className="text-sm leading-relaxed text-slate-600">{project.stack.join(' · ')}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-2">Integrations</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {project.integrations.join(' · ')}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap"
                >
                  Discuss this system
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
