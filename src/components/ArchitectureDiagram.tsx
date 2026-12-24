import type { SystemLayer } from '../data/portfolioData';

interface ArchitectureDiagramProps {
  system: 'ats' | 'scm' | 'erp';
  layers: SystemLayer[];
  activeLayerId: string;
  onSelectLayer: (id: string) => void;
}

export function ArchitectureDiagram({
  system,
  layers,
  activeLayerId,
  onSelectLayer,
}: ArchitectureDiagramProps) {
  const isActive = (id: string) => activeLayerId === id;

  if (system === 'ats') {
    const [domain, app, infra, api] = layers;
    return (
      <div className="w-full" role="group" aria-label="Onion Architecture diagram for Applicant Tracking System">
        <svg viewBox="0 0 460 250" className="w-full h-auto block select-none">
          {/* Outer Presentation & API Layer */}
          <g
            onClick={() => onSelectLayer(api.id)}
            className="cursor-pointer transition-opacity"
            role="button"
            tabIndex={0}
            aria-label={`Select ${api.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(api.id);
              }
            }}
          >
            <rect
              x="16"
              y="12"
              width="428"
              height="226"
              rx="14"
              fill={isActive(api.id) ? '#EFF6FF' : '#FFFFFF'}
              stroke={isActive(api.id) ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={isActive(api.id) ? '1.75' : '1'}
            />
            <text
              x="32"
              y="36"
              fill={isActive(api.id) ? '#1D4ED8' : '#334155'}
              fontSize="11.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Presentation &amp; API
            </text>
            <text
              x="428"
              y="36"
              textAnchor="end"
              fill="#64748B"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Multi-tenant RBAC · Logging
            </text>
          </g>

          {/* Infrastructure Layer */}
          <g
            onClick={() => onSelectLayer(infra.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select ${infra.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(infra.id);
              }
            }}
          >
            <rect
              x="46"
              y="52"
              width="368"
              height="168"
              rx="12"
              fill={isActive(infra.id) ? '#EFF6FF' : '#F8FAFC'}
              stroke={isActive(infra.id) ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={isActive(infra.id) ? '1.75' : '1'}
            />
            <text
              x="62"
              y="76"
              fill={isActive(infra.id) ? '#1D4ED8' : '#334155'}
              fontSize="11.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Infrastructure
            </text>
            <text
              x="398"
              y="76"
              textAnchor="end"
              fill="#64748B"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              EF Core · PayChex · Maps API
            </text>
          </g>

          {/* Application Services Layer */}
          <g
            onClick={() => onSelectLayer(app.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select ${app.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(app.id);
              }
            }}
          >
            <rect
              x="82"
              y="92"
              width="296"
              height="112"
              rx="10"
              fill={isActive(app.id) ? '#EFF6FF' : '#FFFFFF'}
              stroke={isActive(app.id) ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={isActive(app.id) ? '1.75' : '1'}
            />
            <text
              x="98"
              y="116"
              fill={isActive(app.id) ? '#1D4ED8' : '#334155'}
              fontSize="11.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Application Services
            </text>
            <text
              x="362"
              y="116"
              textAnchor="end"
              fill="#64748B"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Async · Caching
            </text>
          </g>

          {/* Domain Core */}
          <g
            onClick={() => onSelectLayer(domain.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select ${domain.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(domain.id);
              }
            }}
          >
            <rect
              x="128"
              y="132"
              width="204"
              height="56"
              rx="8"
              fill={isActive(domain.id) ? '#1D4ED8' : '#0F172A'}
            />
            <text
              x="230"
              y="156"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Domain Core
            </text>
            <text
              x="230"
              y="174"
              textAnchor="middle"
              fill="#DBEAFE"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Applicant &amp; Tenant Entities
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (system === 'scm') {
    const [ui, auth, services, data] = layers;
    return (
      <div className="w-full" role="group" aria-label="Microservices diagram for Supply Chain Management System">
        <svg viewBox="0 0 460 250" className="w-full h-auto block select-none">
          {/* Connectors */}
          <line x1="230" y1="68" x2="230" y2="96" stroke="#94A3B8" strokeWidth="1.25" />
          <line x1="120" y1="126" x2="120" y2="160" stroke="#94A3B8" strokeWidth="1.25" />
          <line x1="340" y1="126" x2="340" y2="160" stroke="#94A3B8" strokeWidth="1.25" />
          <line x1="216" y1="188" x2="244" y2="188" stroke="#94A3B8" strokeWidth="1.25" />
          <polygon points="230,96 226,88 234,88" fill="#94A3B8" />
          <polygon points="120,160 116,152 124,152" fill="#94A3B8" />
          <polygon points="340,160 336,152 344,152" fill="#94A3B8" />

          {/* Angular 18 Client */}
          <g
            onClick={() => onSelectLayer(ui.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select ${ui.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(ui.id);
              }
            }}
          >
            <rect
              x="76"
              y="18"
              width="308"
              height="50"
              rx="10"
              fill={isActive(ui.id) ? '#1D4ED8' : '#0F172A'}
            />
            <text
              x="230"
              y="40"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Angular 18 Client
            </text>
            <text
              x="230"
              y="56"
              textAnchor="middle"
              fill="#DBEAFE"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Orders · Barcode Scan · Shipping &amp; Scheduling
            </text>
          </g>

          {/* Identity & Access Band */}
          <g
            onClick={() => onSelectLayer(auth.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select ${auth.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(auth.id);
              }
            }}
          >
            <rect
              x="40"
              y="96"
              width="380"
              height="40"
              rx="8"
              fill={isActive(auth.id) ? '#EFF6FF' : '#F8FAFC'}
              stroke={isActive(auth.id) ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={isActive(auth.id) ? '1.75' : '1'}
            />
            <text
              x="230"
              y="120"
              textAnchor="middle"
              fill={isActive(auth.id) ? '#1D4ED8' : '#1E293B'}
              fontSize="11.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              ASP.NET Identity · Policy Auth · 2FA (OTP) · SSO
            </text>
          </g>

          {/* Core Microservices */}
          <g
            onClick={() => onSelectLayer(services.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select ${services.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(services.id);
              }
            }}
          >
            <rect
              x="24"
              y="160"
              width="192"
              height="72"
              rx="10"
              fill={isActive(services.id) ? '#EFF6FF' : '#FFFFFF'}
              stroke={isActive(services.id) ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={isActive(services.id) ? '1.75' : '1'}
            />
            <text
              x="120"
              y="186"
              textAnchor="middle"
              fill={isActive(services.id) ? '#1D4ED8' : '#0F172A'}
              fontSize="11.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Core Microservices
            </text>
            <text
              x="120"
              y="204"
              textAnchor="middle"
              fill="#475569"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Order · Driver · Truck · Trailer
            </text>
            <text
              x="120"
              y="220"
              textAnchor="middle"
              fill="#64748B"
              fontSize="10"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              ASP.NET Core Web API · DI
            </text>
          </g>

          {/* Data & Routing */}
          <g
            onClick={() => onSelectLayer(data.id)}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={`Select ${data.label} layer`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectLayer(data.id);
              }
            }}
          >
            <rect
              x="244"
              y="160"
              width="192"
              height="72"
              rx="10"
              fill={isActive(data.id) ? '#EFF6FF' : '#FFFFFF'}
              stroke={isActive(data.id) ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth={isActive(data.id) ? '1.75' : '1'}
            />
            <text
              x="340"
              y="186"
              textAnchor="middle"
              fill={isActive(data.id) ? '#1D4ED8' : '#0F172A'}
              fontSize="11.5"
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              Data &amp; Routing
            </text>
            <text
              x="340"
              y="204"
              textAnchor="middle"
              fill="#475569"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              SQL Server · EF Core · LINQ
            </text>
            <text
              x="340"
              y="220"
              textAnchor="middle"
              fill="#64748B"
              fontSize="10"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Google Maps Route Tracking
            </text>
          </g>
        </svg>
      </div>
    );
  }

  // ERP architecture diagram
  const [modules, uow, repo, sync] = layers;
  return (
    <div className="w-full" role="group" aria-label="Onion ERP and Repository Pattern architecture diagram">
      <svg viewBox="0 0 460 250" className="w-full h-auto block select-none">
        <line x1="230" y1="68" x2="230" y2="88" stroke="#94A3B8" strokeWidth="1.25" />
        <line x1="230" y1="130" x2="230" y2="148" stroke="#94A3B8" strokeWidth="1.25" />
        <line x1="230" y1="190" x2="230" y2="202" stroke="#94A3B8" strokeWidth="1.25" />

        {/* ERP Modules */}
        <g
          onClick={() => onSelectLayer(modules.id)}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label={`Select ${modules.label} layer`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectLayer(modules.id);
            }
          }}
        >
          <rect
            x="24"
            y="18"
            width="412"
            height="50"
            rx="10"
            fill={isActive(modules.id) ? '#1D4ED8' : '#0F172A'}
          />
          <text
            x="230"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            ERP Domain Modules
          </text>
          <text
            x="230"
            y="56"
            textAnchor="middle"
            fill="#DBEAFE"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Accounts · Warehouse · MRP · Shipping
          </text>
        </g>

        {/* Unit of Work */}
        <g
          onClick={() => onSelectLayer(uow.id)}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label={`Select ${uow.label} layer`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectLayer(uow.id);
            }
          }}
        >
          <rect
            x="52"
            y="86"
            width="356"
            height="44"
            rx="8"
            fill={isActive(uow.id) ? '#EFF6FF' : '#F8FAFC'}
            stroke={isActive(uow.id) ? '#1D4ED8' : '#CBD5E1'}
            strokeWidth={isActive(uow.id) ? '1.75' : '1'}
          />
          <text
            x="230"
            y="106"
            textAnchor="middle"
            fill={isActive(uow.id) ? '#1D4ED8' : '#0F172A'}
            fontSize="11.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            Unit of Work Pattern
          </text>
          <text
            x="230"
            y="121"
            textAnchor="middle"
            fill="#64748B"
            fontSize="10.2"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Transaction management &amp; cross-repository consistency
          </text>
        </g>

        {/* Generic Repository */}
        <g
          onClick={() => onSelectLayer(repo.id)}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label={`Select ${repo.label} layer`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectLayer(repo.id);
            }
          }}
        >
          <rect
            x="52"
            y="146"
            width="356"
            height="44"
            rx="8"
            fill={isActive(repo.id) ? '#EFF6FF' : '#FFFFFF'}
            stroke={isActive(repo.id) ? '#1D4ED8' : '#CBD5E1'}
            strokeWidth={isActive(repo.id) ? '1.75' : '1'}
          />
          <text
            x="230"
            y="166"
            textAnchor="middle"
            fill={isActive(repo.id) ? '#1D4ED8' : '#0F172A'}
            fontSize="11.5"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            Generic Repository Pattern
          </text>
          <text
            x="230"
            y="181"
            textAnchor="middle"
            fill="#64748B"
            fontSize="10.2"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Centralized data access &amp; reusable queries
          </text>
        </g>

        {/* SQL Server & Sync Scheduler */}
        <g
          onClick={() => onSelectLayer(sync.id)}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label={`Select ${sync.label} layer`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectLayer(sync.id);
            }
          }}
        >
          <rect
            x="24"
            y="200"
            width="412"
            height="38"
            rx="8"
            fill={isActive(sync.id) ? '#EFF6FF' : '#F8FAFC'}
            stroke={isActive(sync.id) ? '#1D4ED8' : '#CBD5E1'}
            strokeWidth={isActive(sync.id) ? '1.75' : '1'}
          />
          <text
            x="230"
            y="223"
            textAnchor="middle"
            fill={isActive(sync.id) ? '#1D4ED8' : '#1E293B'}
            fontSize="11"
            fontWeight="600"
            fontFamily="JetBrains Mono, monospace"
          >
            SQL Server Stored Procedures · Background API Sync Scheduler
          </text>
        </g>
      </svg>
    </div>
  );
}
