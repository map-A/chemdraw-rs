import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Compass } from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { docCalculateGeometry } from '../../api/modules/domainCalculations';
import type { Atom, Molecule } from '../../types/chem';
import { INSPECTOR_FOCUS_EVENT, type InspectorFocusRequest } from './inspectorEvents';

const GEOMETRY_COLLAPSED_KEY = 'chemdraw_inspector_geometry_collapsed';
const PX_PER_STANDARD_CC_BOND = 42.0;
const STANDARD_CC_ANGSTROM = 1.54;
const normalizeZero = (val: number): number => (val === 0 ? 0 : val);

export interface GeometryReadoutMetrics {
  atomCount: number;
  centerX: number;
  centerY: number;
  widthPt: number;
  heightPt: number;
  angleDeg: number;
  lengthAngstrom: number;
  mode: 'empty' | 'canvas' | 'selection' | 'pair' | 'triplet';
}

export function computeFallbackGeometry(
  molecule: Molecule,
  selectedAtoms: Atom[]
): GeometryReadoutMetrics {
  const atoms = selectedAtoms.length > 0 ? selectedAtoms : molecule.atoms;
  if (atoms.length === 0) {
    return {
      atomCount: 0,
      centerX: 0,
      centerY: 0,
      widthPt: 0,
      heightPt: 0,
      angleDeg: 0,
      lengthAngstrom: 0,
      mode: 'empty',
    };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let sumX = 0;
  let sumY = 0;

  for (const a of atoms) {
    const [x, y] = a.pos;
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    sumX += x;
    sumY += y;
  }

  const centerX = Math.round((sumX / atoms.length) * 10) / 10;
  const centerY = Math.round((sumY / atoms.length) * 10) / 10;
  const widthPt = Math.round((maxX - minX) * 10) / 10;
  const heightPt = Math.round((maxY - minY) * 10) / 10;

  let angleDeg = 0;
  let lengthAngstrom = 0;
  let mode: GeometryReadoutMetrics['mode'] =
    selectedAtoms.length > 0 ? 'selection' : 'canvas';

  if (selectedAtoms.length === 2) {
    mode = 'pair';
    const [a1, a2] = selectedAtoms;
    const dx = a2.pos[0] - a1.pos[0];
    const dy = a2.pos[1] - a1.pos[1];
    const distPx = Math.hypot(dx, dy);
    lengthAngstrom =
      Math.round(((distPx / PX_PER_STANDARD_CC_BOND) * STANDARD_CC_ANGSTROM) * 100) / 100;
    angleDeg = Math.round(((Math.atan2(-dy, dx) * 180) / Math.PI) * 10) / 10;
  } else if (selectedAtoms.length === 3) {
    mode = 'triplet';
    const [a1, vertex, a3] = selectedAtoms;
    const v1x = a1.pos[0] - vertex.pos[0];
    const v1y = a1.pos[1] - vertex.pos[1];
    const v2x = a3.pos[0] - vertex.pos[0];
    const v2y = a3.pos[1] - vertex.pos[1];
    const mag1 = Math.hypot(v1x, v1y);
    const mag2 = Math.hypot(v2x, v2y);
    if (mag1 > 1e-6 && mag2 > 1e-6) {
      const cosTheta = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (mag1 * mag2)));
      angleDeg = Math.round(((Math.acos(cosTheta) * 180) / Math.PI) * 10) / 10;
      const avgPx = (mag1 + mag2) * 0.5;
      lengthAngstrom =
        Math.round(((avgPx / PX_PER_STANDARD_CC_BOND) * STANDARD_CC_ANGSTROM) * 100) / 100;
    }
  } else {
    const atomSet = new Set(atoms.map((a) => a.id));
    const atomMap = new Map(atoms.map((a) => [a.id, a]));
    let bondSum = 0;
    let bondCount = 0;
    for (const b of molecule.bonds) {
      if (atomSet.has(b.source) && atomSet.has(b.target)) {
        const s = atomMap.get(b.source);
        const tg = atomMap.get(b.target);
        if (s && tg) {
          bondSum += Math.hypot(tg.pos[0] - s.pos[0], tg.pos[1] - s.pos[1]);
          bondCount += 1;
        }
      }
    }
    if (bondCount > 0) {
      const avgPx = bondSum / bondCount;
      lengthAngstrom =
        Math.round(((avgPx / PX_PER_STANDARD_CC_BOND) * STANDARD_CC_ANGSTROM) * 100) / 100;
    }
  }

  return {
    atomCount: atoms.length,
    centerX: normalizeZero(centerX),
    centerY: normalizeZero(centerY),
    widthPt: normalizeZero(widthPt),
    heightPt: normalizeZero(heightPt),
    angleDeg: normalizeZero(angleDeg),
    lengthAngstrom: normalizeZero(lengthAngstrom),
    mode,
  };
}

export const LiveGeometryStrip: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(GEOMETRY_COLLAPSED_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [highlighted, setHighlighted] = useState(false);

  const selectedAtomIds = useMemo(
    () => Array.from(store.selectedAtomIds),
    [store.selectedAtomIds]
  );
  const selectedAtoms = useMemo(
    () => store.molecule.atoms.filter((a) => store.selectedAtomIds.has(a.id)),
    [store.molecule.atoms, store.selectedAtomIds]
  );

  const fallbackMetrics = useMemo(
    () => computeFallbackGeometry(store.molecule, selectedAtoms),
    [store.molecule, selectedAtoms]
  );

  const [ipcMetrics, setIpcMetrics] = useState<GeometryReadoutMetrics | null>(null);
  const docId = store.activeDoc?.id || '';
  const selKey = selectedAtomIds.join(',');

  useEffect(() => {
    const onFocus = (ev: Event) => {
      const detail = (ev as CustomEvent<InspectorFocusRequest>).detail;
      if (detail?.target === 'geometry') {
        setCollapsed(false);
        try {
          localStorage.setItem(GEOMETRY_COLLAPSED_KEY, '0');
        } catch {
          // ignore storage write failure
        }
        setHighlighted(true);
        setTimeout(() => setHighlighted(false), 1200);
      }
    };
    window.addEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
    return () => window.removeEventListener(INSPECTOR_FOCUS_EVENT, onFocus);
  }, []);

  useEffect(() => {
    if (!docId) {
      setIpcMetrics(null);
      return;
    }
    let active = true;
    docCalculateGeometry(docId, selectedAtomIds)
      .then((res) => {
        if (!active || !res) {
          if (active) setIpcMetrics(null);
          return;
        }
        const m = res.metrics;
        const count = selectedAtomIds.length > 0 ? selectedAtomIds.length : m.total_atoms;
        if (count === 0) {
          setIpcMetrics({
            atomCount: 0,
            centerX: 0,
            centerY: 0,
            widthPt: 0,
            heightPt: 0,
            angleDeg: 0,
            lengthAngstrom: 0,
            mode: 'empty',
          });
          return;
        }
        const ang = res.pair_angle_deg ?? m.principal_angle_deg;
        const bondA =
          res.pair_distance_angstrom ??
          (m.avg_bond_length / PX_PER_STANDARD_CC_BOND) * STANDARD_CC_ANGSTROM;
        const mode: GeometryReadoutMetrics['mode'] =
          selectedAtomIds.length === 2
            ? 'pair'
            : selectedAtomIds.length === 3
            ? 'triplet'
            : selectedAtomIds.length > 0
            ? 'selection'
            : 'canvas';
        setIpcMetrics({
          atomCount: count,
          centerX: Math.round(m.centroid[0] * 10) / 10,
          centerY: Math.round(m.centroid[1] * 10) / 10,
          widthPt: Math.round(m.width * 10) / 10,
          heightPt: Math.round(m.height * 10) / 10,
          angleDeg: Math.round(ang * 10) / 10,
          lengthAngstrom: Math.round(bondA * 100) / 100,
          mode,
        });
      })
      .catch(() => {
        if (active) setIpcMetrics(null);
      });
    return () => {
      active = false;
    };
  }, [docId, store.molecule, selKey]);

  const metrics = ipcMetrics ?? fallbackMetrics;

  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    try {
      localStorage.setItem(GEOMETRY_COLLAPSED_KEY, next ? '1' : '0');
    } catch {
      // ignore storage write failure
    }
  };

  const scopeBadge = (() => {
    switch (metrics.mode) {
      case 'pair':
        return t('inspector.geo_scope_pair', '2-Atom Dist');
      case 'triplet':
        return t('inspector.geo_scope_triplet', '3-Atom Angle');
      case 'selection':
        return t('inspector.geo_scope_sel', '{count} Atoms', { count: metrics.atomCount });
      case 'canvas':
        return t('inspector.geo_scope_canvas', 'Canvas ({count})', { count: metrics.atomCount });
      default:
        return t('inspector.geo_scope_empty', 'Empty');
    }
  })();

  return (
    <div
      data-testid="inspector-live-geometry"
      className={`border-b border-slate-200 transition-colors shrink-0 ${
        highlighted ? 'bg-sky-50' : 'bg-slate-50/90'
      }`}
    >
      <button
        type="button"
        onClick={toggleCollapsed}
        className="w-full px-2.5 py-1.5 flex items-center justify-between text-[10px] hover:bg-slate-100/80 transition-colors"
      >
        <span className="font-bold text-slate-700 flex items-center gap-1">
          {collapsed ? (
            <ChevronRight className="w-3 h-3 text-slate-400" />
          ) : (
            <ChevronDown className="w-3 h-3 text-slate-400" />
          )}
          <Compass className="w-3 h-3 text-sky-600" />
          <span>{t('inspector.geometry_strip_title', 'CAD Geometry & Dimensions')}</span>
        </span>
        <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
          {collapsed
            ? `${metrics.widthPt}×${metrics.heightPt} pt • ${metrics.lengthAngstrom} Å`
            : scopeBadge}
        </span>
      </button>

      {!collapsed && (
        <div className="px-2.5 pb-2 grid grid-cols-4 gap-1 font-mono text-[10px]">
          <div className="px-1.5 py-1 rounded bg-white border border-slate-200/90">
            <div className="text-[9px] text-slate-400 uppercase">
              {t('inspector.geo_xy', 'X / Y')}
            </div>
            <div className="font-bold text-slate-800 truncate">
              {metrics.centerX}, {metrics.centerY}
            </div>
          </div>
          <div className="px-1.5 py-1 rounded bg-white border border-slate-200/90">
            <div className="text-[9px] text-slate-400 uppercase">
              {t('inspector.geo_wh', 'W × H')}
            </div>
            <div className="font-bold text-slate-800 truncate">
              {metrics.widthPt}×{metrics.heightPt}
            </div>
          </div>
          <div className="px-1.5 py-1 rounded bg-white border border-slate-200/90">
            <div className="text-[9px] text-slate-400 uppercase">
              {t('inspector.geo_angle', 'Angle')}
            </div>
            <div className="font-bold text-slate-800">{metrics.angleDeg}°</div>
          </div>
          <div className="px-1.5 py-1 rounded bg-white border border-slate-200/90">
            <div className="text-[9px] text-slate-400 uppercase">
              {metrics.mode === 'pair'
                ? t('inspector.geo_dist', 'Dist')
                : t('inspector.geo_len', 'Bond')}
            </div>
            <div className="font-bold text-sky-700">{metrics.lengthAngstrom} Å</div>
          </div>
        </div>
      )}
    </div>
  );
};
