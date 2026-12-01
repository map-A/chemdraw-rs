import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docStampOrbital } from '@/api';

interface OrbitalDef {
  id: string;
  nameKey: string;
  nameFallback: string;
  descKey: string;
  descFallback: string;
  strokeColor: string;
  previewSvg: string;
}

const ORBITAL_LIBRARY: OrbitalDef[] = [
  {
    id: 's_orbital',
    nameKey: 'plugin_orbitals.s_name',
    nameFallback: 's Orbital',
    descKey: 'plugin_orbitals.s_desc',
    descFallback: 'Spherical s electron orbital',
    strokeColor: '#0284c7',
    previewSvg:
      '<svg viewBox="0 0 44 44" width="36" height="36"><circle cx="22" cy="22" r="18" fill="rgba(56, 189, 248, 0.25)" stroke="#0284c7" stroke-width="1.6"/><text x="22" y="25" text-anchor="middle" font-size="11" fill="#0369a1" font-weight="bold">s</text></svg>',
  },
  {
    id: 'p_orbital_v',
    nameKey: 'plugin_orbitals.pv_name',
    nameFallback: 'p-Vertical',
    descKey: 'plugin_orbitals.pv_desc',
    descFallback: 'Vertical pz dumbbell orbital',
    strokeColor: '#0369a1',
    previewSvg:
      '<svg viewBox="0 0 32 64" width="20" height="40"><path d="M 16 32 C 6 22 8 4 16 2 C 24 4 26 22 16 32 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><path d="M 16 32 C 6 42 8 60 16 62 C 24 60 26 42 16 32 Z" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/><text x="16" y="20" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">+</text><text x="16" y="52" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">−</text></svg>',
  },
  {
    id: 'p_orbital_h',
    nameKey: 'plugin_orbitals.ph_name',
    nameFallback: 'p-Horizontal',
    descKey: 'plugin_orbitals.ph_desc',
    descFallback: 'Horizontal px dumbbell orbital',
    strokeColor: '#0369a1',
    previewSvg:
      '<svg viewBox="0 0 64 32" width="40" height="20"><path d="M 32 16 C 22 6 4 8 2 16 C 4 24 22 26 32 16 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><path d="M 32 16 C 42 6 60 8 62 16 C 60 24 42 26 32 16 Z" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/><text x="16" y="19" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">+</text><text x="48" y="19" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">−</text></svg>',
  },
  {
    id: 'single_lobe',
    nameKey: 'plugin_orbitals.sp3_name',
    nameFallback: 'sp³ Hybrid Lobe',
    descKey: 'plugin_orbitals.sp3_desc',
    descFallback: 'Single directional hybrid lobe',
    strokeColor: '#9333ea',
    previewSvg:
      '<svg viewBox="0 0 28 48" width="20" height="34"><path d="M 14 46 C 4 36 6 6 14 2 C 22 6 24 36 14 46 Z" fill="#c084fc" stroke="#7e22ce" stroke-width="1.4"/><text x="14" y="24" text-anchor="middle" font-size="8" fill="#581c87" font-weight="bold">sp³</text></svg>',
  },
  {
    id: 'd_orbital_clover',
    nameKey: 'plugin_orbitals.d_clover_name',
    nameFallback: 'd-Clover',
    descKey: 'plugin_orbitals.d_clover_desc',
    descFallback: 'Four-lobed dxy / dx²-y² orbital',
    strokeColor: '#c2410c',
    previewSvg:
      '<svg viewBox="0 0 56 56" width="36" height="36"><g transform="rotate(45 28 28)"><path d="M 28 28 C 18 16 20 4 28 4 C 36 4 38 16 28 28 Z" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/><path d="M 28 28 C 18 40 20 52 28 52 C 36 52 38 40 28 28 Z" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/><path d="M 28 28 C 16 18 4 20 4 28 C 4 36 16 38 28 28 Z" fill="#ffffff" stroke="#c2410c" stroke-width="1.2"/><path d="M 28 28 C 40 18 52 20 52 28 C 52 36 40 38 28 28 Z" fill="#ffffff" stroke="#c2410c" stroke-width="1.2"/></g></svg>',
  },
  {
    id: 'd_z2',
    nameKey: 'plugin_orbitals.dz2_name',
    nameFallback: 'dz² Orbital',
    descKey: 'plugin_orbitals.dz2_desc',
    descFallback: 'Axial dz² lobes with equatorial torus',
    strokeColor: '#c2410c',
    previewSvg:
      '<svg viewBox="0 0 44 64" width="24" height="36"><path d="M 22 32 C 12 22 14 4 22 2 C 30 4 32 22 22 32 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.4"/><path d="M 22 32 C 12 42 14 60 22 62 C 30 60 32 42 22 32 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.4"/><ellipse cx="22" cy="32" rx="18" ry="6" fill="rgba(254, 215, 170, 0.7)" stroke="#c2410c" stroke-width="1.4"/></svg>',
  },
  {
    id: 'pi_cloud',
    nameKey: 'plugin_orbitals.pi_name',
    nameFallback: 'π Cloud',
    descKey: 'plugin_orbitals.pi_desc',
    descFallback: 'Delocalized π conjugation cloud',
    strokeColor: '#059669',
    previewSvg:
      '<svg viewBox="0 0 60 30" width="38" height="20"><ellipse cx="30" cy="15" rx="26" ry="11" fill="rgba(16, 185, 129, 0.25)" stroke="#059669" stroke-width="1.4" stroke-dasharray="3,2"/><text x="30" y="19" text-anchor="middle" font-size="10" fill="#047857" font-weight="bold">π</text></svg>',
  },
];

export const OrbitalsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [selectedOrbId, setSelectedOrbId] = useState<string>('p_orbital_v');

  const handlePlaceOrbital = async (def: OrbitalDef) => {
    setSelectedOrbId(def.id);
    const doc = store.activeDoc;
    if (!doc) return;

    const selectedAtomId =
      doc.selectedAtomIds.size > 0 ? Array.from(doc.selectedAtomIds)[0] : null;

    const state = await docStampOrbital(doc.id, def.id, selectedAtomId, null, def.strokeColor);
    if (state) {
      await store.syncBackendState(doc.id, state);
      notificationService.success(
        t('plugin_orbitals.placed_msg', 'Placed {name} orbital onto canvas', {
          name: t(def.nameKey, def.nameFallback),
        })
      );
    }
  };

  return (
    <DockableToolbarFrame
      toolbarId="orbitals"
      title={t('plugin_orbitals.title', 'Orbitals')}
      defaultWidth={230}
      minWidth={36}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        <div className="text-[10px] text-slate-500 font-medium">
          {t(
            'plugin_orbitals.hint',
            'Click to place orbital; attaches to selected atom automatically:'
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5 max-h-72 overflow-y-auto p-1 bg-slate-50/70 rounded-lg border border-slate-200">
          {ORBITAL_LIBRARY.map((orb) => {
            const isSelected = selectedOrbId === orb.id;
            const label = t(orb.nameKey, orb.nameFallback);
            const desc = t(orb.descKey, orb.descFallback);
            return (
              <button
                key={orb.id}
                onClick={() => void handlePlaceOrbital(orb)}
                className={`p-1.5 rounded-lg border transition-all flex flex-col items-center justify-between text-center gap-1 group shadow-2xs hover:scale-[1.02] active:scale-[0.98] ${
                  isSelected
                    ? 'bg-sky-50/90 border-sky-400 ring-1 ring-sky-300'
                    : 'bg-white hover:bg-slate-50 border-slate-200'
                }`}
                title={`${label}\n${desc}`}
              >
                <div
                  className="w-full h-12 flex items-center justify-center pointer-events-none"
                  dangerouslySetInnerHTML={{ __html: orb.previewSvg }}
                />
                <span className="text-[10px] font-bold text-slate-700 truncate w-full group-hover:text-sky-700">
                  {label}
                </span>
                <span className="text-[9px] text-slate-400 font-mono truncate w-full">
                  {orb.id}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
