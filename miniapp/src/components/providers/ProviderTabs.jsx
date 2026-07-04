import React from 'react';
import { Link } from 'react-router-dom';
import { getProviderWorkspaceRoute } from '../../lib/providerManifests';

export default function ProviderTabs({ manifest, activeLane }) {
  const lanes = Array.isArray(manifest.lanes) ? manifest.lanes : [];

  return (
    <nav className="overflow-x-auto rounded-[24px] border border-white/10 bg-[var(--tg-section-bg-color)] p-2" aria-label={`${manifest.displayName} workspace sections`}>
      <div className="flex min-w-max gap-2">
        {lanes.map((lane) => {
          const active = lane.id === activeLane;
          return (
            <Link
              key={lane.id}
              to={getProviderWorkspaceRoute(manifest.slug, lane.id)}
              className={
                active
                  ? 'rounded-2xl border border-[var(--provider-accent-border)] bg-[var(--provider-accent-soft)] px-3 py-2 text-xs font-black text-[var(--tg-text-color)]'
                  : 'rounded-2xl border border-transparent px-3 py-2 text-xs font-black text-[var(--tg-subtitle-text-color)] transition hover:border-white/10 hover:bg-white/[0.045] hover:text-[var(--tg-text-color)]'
              }
            >
              {lane.shortLabel || lane.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
