import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { useTranslation } from '@/i18n';
import { notificationService } from '@/services/notificationService';
import { docStampOrbital } from '@/api';
import type { OrbitalPresetId } from '@/types/chem';
import { MousePointerClick, Paintbrush, RefreshCw } from 'lucide-react';

interface OrbitalDef {
  id: OrbitalPresetId;
  nameKey: string;
  nameFallback: string;
  descKey: string;
  descFallback: string;
  renderSvg: (color: string, inverted: boolean) => string;
}

const LOBE_COLORS = [
  { id: 'sky', hex: '#0284c7' },
  { id: 'purple', hex: '#7e22ce' },
  { id: 'amber', hex: '#c2410c' },
  { id: 'emerald', hex: '#059669' },
  { id: 'slate', hex: '#334155' },
];

const ORBITAL_LIBRARY: OrbitalDef[] = [
  {
    id: 's_orbital',
    nameKey: 'plugin_orbitals.s_name',
    nameFallback: 's Orbital',
    descKey: 'plugin_orbitals.s_desc',
    descFallback: 'Spherical s electron orbital',
    renderSvg: (c, inv) =>
      `<svg viewBox="0 0 44 44" width="34" height="34"><circle cx="22" cy="22" r="17" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.24'}" stroke="${c}" stroke-width="1.6"/><text x="22" y="25" text-anchor="middle" font-size="10" fill="${c}" font-weight="bold">${inv ? '−' : '+'}</text></svg>`,
  },
  {
    id: 'p_orbital_v',
    nameKey: 'plugin_orbitals.pv_name',
    nameFallback: 'pz Vertical',
    descKey: 'plugin_orbitals.pv_desc',
    descFallback: 'Vertical pz dumbbell orbital',
    renderSvg: (c, inv) =>
      `<svg viewBox="0 0 32 64" width="18" height="36"><path d="M 16 32 C 6 22 8 4 16 2 C 24 4 26 22 16 32 Z" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.45'}" stroke="${c}" stroke-width="1.5"/><path d="M 16 32 C 6 42 8 60 16 62 C 24 60 26 42 16 32 Z" fill="${inv ? c : '#ffffff'}" fill-opacity="${inv ? '0.45' : '1'}" stroke="${c}" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'p_orbital_h',
    nameKey: 'plugin_orbitals.ph_name',
    nameFallback: 'px Horizontal',
    descKey: 'plugin_orbitals.ph_desc',
    descFallback: 'Horizontal px dumbbell orbital',
    renderSvg: (c, inv) =>
      `<svg viewBox="0 0 64 32" width="36" height="18"><path d="M 32 16 C 22 6 4 8 2 16 C 4 24 22 26 32 16 Z" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.45'}" stroke="${c}" stroke-width="1.5"/><path d="M 32 16 C 42 6 60 8 62 16 C 60 24 42 26 32 16 Z" fill="${inv ? c : '#ffffff'}" fill-opacity="${inv ? '0.45' : '1'}" stroke="${c}" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'single_lobe',
    nameKey: 'plugin_orbitals.sp3_name',
    nameFallback: 'sp³ Hybrid Lobe',
    descKey: 'plugin_orbitals.sp3_desc',
    descFallback: 'Directional sp / sp² / sp³ hybrid lobe',
    renderSvg: (c, inv) =>
      `<svg viewBox="0 0 28 48" width="18" height="32"><path d="M 14 46 C 4 36 6 6 14 2 C 22 6 24 36 14 46 Z" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.42'}" stroke="${c}" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'd_orbital_clover',
    nameKey: 'plugin_orbitals.d_clover_name',
    nameFallback: 'dxy Clover',
    descKey: 'plugin_orbitals.d_clover_desc',
    descFallback: 'Four-lobed dxy / dx²-y² orbital',
    renderSvg: (c, inv) =>
      `<svg viewBox="0 0 56 56" width="34" height="34"><g transform="rotate(45 28 28)"><path d="M 28 28 C 18 16 20 4 28 4 C 36 4 38 16 28 28 Z" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.45'}" stroke="${c}" stroke-width="1.3"/><path d="M 28 28 C 18 40 20 52 28 52 C 36 52 38 40 28 28 Z" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.45'}" stroke="${c}" stroke-width="1.3"/><path d="M 28 28 C 16 18 4 20 4 28 C 4 36 16 38 28 28 Z" fill="${inv ? c : '#ffffff'}" fill-opacity="${inv ? '0.45' : '1'}" stroke="${c}" stroke-width="1.3"/><path d="M 28 28 C 40 18 52 20 52 28 C 52 36 40 38 28 28 Z" fill="${inv ? c : '#ffffff'}" fill-opacity="${inv ? '0.45' : '1'}" stroke="${c}" stroke-width="1.3"/></g></svg>`,
  },
  {
    id: 'd_z2',
    nameKey: 'plugin_orbitals.dz2_name',
    nameFallback: 'dz² Orbital',
    descKey: 'plugin_orbitals.dz2_desc',
    descFallback: 'Axial dz² lobes with equatorial torus',
    renderSvg: (c, inv) =>
      `<svg viewBox="0 0 44 64" width="22" height="34"><path d="M 22 32 C 12 22 14 4 22 2 C 30 4 32 22 22 32 Z" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.42'}" stroke="${c}" stroke-width="1.4"/><path d="M 22 32 C 12 42 14 60 22 62 C 30 60 32 42 22 32 Z" fill="${inv ? '#ffffff' : c}" fill-opacity="${inv ? '1' : '0.42'}" stroke="${c}" stroke-width="1.4"/><ellipse cx="22" cy="32" rx="18" ry="6" fill="${inv ? c : '#ffffff'}" fill-opacity="${inv ? '0.45' : '0.9'}" stroke="${c}" stroke-width="1.4"/></svg>`,
  },
  {
    id: 'pi_cloud',
    nameKey: 'plugin_orbitals.pi_name',
    nameFallback: 'pi Cloud',
    descKey: 'plugin_orbitals.pi_desc',
    descFallback: 'Delocalized pi conjugation cloud',
    renderSvg: (c, inv) =>
      `<svg viewBox="0 0 60 30" width="36" height="18"><ellipse cx="30" cy="15" rx="26" ry="11" fill="${c}" fill-opacity="${inv ? '0.12' : '0.28'}" stroke="${c}" stroke-width="1.4" stroke-dasharray="3,2"/></svg>`,
  },
];

export const OrbitalsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();
  const [selectedOrbId, setSelectedOrbId] = useState<OrbitalPresetId>('p_orbital_v');
  const [interactionMode, setInteractionMode] = useState<'stamp' | 'brush'>('stamp');
  const [activeColor, setActiveColor] = useState<string>('#0284c7');
  const [invertPhase, setInvertPhase] = useState<boolean>(false);

  const handleSelectOrbital = async (def: OrbitalDef) => {
    setSelectedOrbId(def.id);
    const label = t(def.nameKey, def.nameFallback);

    if (interactionMode === 'brush') {
      store.setCurrentColor(activeColor);
      store.setActiveToolWithPreset('orbital', { orbital: def.id });
      notificationService.info(
        t('plugin_orbitals.brush_active_msg', 'Activated {name} canvas brush', { name: label })
      );
      return;
    }

    const doc = store.activeDoc;
    if (!doc) return;

    const selectedAtomId =
      doc.selectedAtomIds.size > 0 ? Array.from(doc.selectedAtomIds)[0] : null;

    const state = await docStampOrbital(doc.id, def.id, selectedAtomId, null, activeColor);
    if (state) {
      await store.syncBackendState(doc.id, state);
      notificationService.success(
        t('plugin_orbitals.placed_msg', 'Placed {name} orbital onto canvas', {
          name: label,
        })
      );
    }
  };

  return (
    <DockableToolbarFrame
      toolbarId="orbitals"
      title={t('plugin_orbitals.title', 'Orbitals')}
      defaultWidth={244}
      minWidth={180}
    >
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        {/* Placement Mode + Phase Flip */}
        <div className="flex items-center justify-between gap-1 bg-slate-100 p-0.5 rounded-md border border-slate-200">
          <button
            type="button"
            onClick={() => setInteractionMode('stamp')}
            className={`flex-1 py-1 px-1.5 rounded text-[10px] font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer ${
              interactionMode === 'stamp'
                ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MousePointerClick className="w-3 h-3 text-sky-600" />
            <span>{t('plugin_orbitals.mode_stamp', 'Stamp Now')}</span>
          </button>
          <button
            type="button"
            onClick={() => setInteractionMode('brush')}
            className={`flex-1 py-1 px-1.5 rounded text-[10px] font-medium flex items-center justify-center gap-1 transition-colors cursor-pointer ${
              interactionMode === 'brush'
                ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Paintbrush className="w-3 h-3 text-purple-600" />
            <span>{t('plugin_orbitals.mode_brush', 'Canvas Brush')}</span>
          </button>
        </div>

        {/* Lobe Color Swatches & Phase (+/-) Toggle */}
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            {LOBE_COLORS.map((swatch) => (
              <button
                key={swatch.id}
                type="button"
                onClick={() => setActiveColor(swatch.hex)}
                style={{ backgroundColor: swatch.hex }}
                className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                  activeColor === swatch.hex ? 'ring-2 ring-sky-400 scale-115 border-white' : 'border-slate-300'
                }`}
                title={swatch.hex}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setInvertPhase((v) => !v)}
            className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
              invertPhase
                ? 'bg-slate-800 text-white border-slate-800'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
            title={t('plugin_orbitals.flip_phase_tip', 'Invert lobe wavefunction phase (+/-)')}
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>{invertPhase ? '− / +' : '+ / −'}</span>
          </button>
        </div>

        {/* Orbital Grid */}
        <div className="grid grid-cols-2 gap-1.5 max-h-72 overflow-y-auto p-1 bg-slate-50/70 rounded-lg border border-slate-200">
          {ORBITAL_LIBRARY.map((orb) => {
            const isBrushActive =
              store.activeTool === 'orbital' && store.activeOrbitalPreset === orb.id;
            const isSelected = selectedOrbId === orb.id || isBrushActive;
            const label = t(orb.nameKey, orb.nameFallback);
            const desc = t(orb.descKey, orb.descFallback);
            return (
              <button
                key={orb.id}
                type="button"
                onClick={() => void handleSelectOrbital(orb)}
                className={`p-1.5 rounded-lg border transition-all flex flex-col items-center justify-between text-center gap-1 group shadow-2xs hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                  isSelected
                    ? 'bg-sky-50/90 border-sky-400 ring-1 ring-sky-300'
                    : 'bg-white hover:bg-slate-50 border-slate-200'
                }`}
                title={`${label}\n${desc}`}
              >
                <div
                  className="w-full h-11 flex items-center justify-center pointer-events-none"
                  dangerouslySetInnerHTML={{ __html: orb.renderSvg(activeColor, invertPhase) }}
                />
                <span className="text-[10px] font-bold text-slate-700 truncate w-full group-hover:text-sky-700">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
