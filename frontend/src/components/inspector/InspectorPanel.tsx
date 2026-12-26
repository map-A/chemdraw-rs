import React, { useEffect, useState } from 'react';
import {
  Atom as AtomIcon,
  Brackets,
  FileSliders,
  Layers,
  MoveRight,
  Square,
  Type,
} from 'lucide-react';
import { useDocumentStore } from '../../store';
import { useTranslation } from '../../i18n';
import { ContextualStructurePane, type StructureSubTab } from './ContextualStructurePane';
import {
  ArrangeMultiSelectSection,
  BracketContextSection,
  GraphicShapeContextSection,
  ReactionArrowContextSection,
  TextContextSection,
} from './ContextualObjectsPane';
import { ContextualDocumentPane, type DocumentSubTab } from './ContextualDocumentPane';
import { LiveGeometryStrip } from './LiveGeometryStrip';
import { INSPECTOR_FOCUS_EVENT, type InspectorFocusRequest } from './inspectorEvents';

type ContextCategory =
  | 'document'
  | 'arrange'
  | 'structure'
  | 'text'
  | 'arrow'
  | 'bracket'
  | 'shape';

const CATEGORY_ACCENTS: Record<
  ContextCategory,
  { badgeBg: string; badgeText: string; border: string; title: string }
> = {
  document: {
    badgeBg: 'bg-slate-100',
    badgeText: 'text-slate-700',
    border: 'border-slate-300',
    title: 'Document & Lab Workbench',
  },
  arrange: {
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-800',
    border: 'border-rose-400',
    title: 'Multi-Object Arrange',
  },
  structure: {
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-800',
    border: 'border-emerald-500',
    title: 'Chemical Structure Tools',
  },
  text: {
    badgeBg: 'bg-sky-50',
    badgeText: 'text-sky-800',
    border: 'border-sky-500',
    title: 'Text & Typography Format',
  },
  arrow: {
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-800',
    border: 'border-amber-500',
    title: 'Reaction & Arrow Tools',
  },
  bracket: {
    badgeBg: 'bg-purple-50',
    badgeText: 'text-purple-800',
    border: 'border-purple-500',
    title: 'Bracket & Polymer Format',
  },
  shape: {
    badgeBg: 'bg-indigo-50',
    badgeText: 'text-indigo-800',
    border: 'border-indigo-500',
    title: 'Graphic & Shape Format',
  },
};

export const InspectorPanel: React.FC = () => {
  const store = useDocumentStore();
  const { t } = useTranslation();

  const selectedAtoms = store.molecule.atoms.filter((a) => store.selectedAtomIds.has(a.id));
  const selectedBonds = store.molecule.bonds.filter((b) => store.selectedBondIds.has(b.id));
  const selectedTexts = (store.molecule.texts || []).filter((tx) => store.selectedTextIds.has(tx.id));
  const selectedArrows = (store.molecule.arrows || []).filter((ar) =>
    store.selectedArrowIds.has(ar.id)
  );
  const selectedBrackets = (store.molecule.brackets || []).filter((br) =>
    store.selectedBracketIds.has(br.id)
  );
  const selectedShapes = (store.molecule.shapes || []).filter((sh) =>
    store.selectedShapeIds.has(sh.id)
  );

  const hasStructure = selectedAtoms.length > 0 || selectedBonds.length > 0;
  const hasText = selectedTexts.length > 0;
  const hasArrow = selectedArrows.length > 0;
  const hasBracket = selectedBrackets.length > 0;
  const hasShape = selectedShapes.length > 0;

  const availableCategories: ContextCategory[] = [];
  if (hasStructure) availableCategories.push('structure');
  if (hasText) availableCategories.push('text');
  if (hasArrow) availableCategories.push('arrow');
  if (hasBracket) availableCategories.push('bracket');
  if (hasShape) availableCategories.push('shape');

  const totalEntityCount =
    selectedAtoms.length +
    selectedBonds.length +
    selectedTexts.length +
    selectedArrows.length +
    selectedBrackets.length +
    selectedShapes.length;

  const autoPrimaryCategory: ContextCategory =
    availableCategories.length === 0
      ? 'document'
      : availableCategories.length > 1
      ? 'arrange'
      : availableCategories[0];

  const [manualCategory, setManualCategory] = useState<ContextCategory | null>(null);
  const [requestedDocTab, setRequestedDocTab] = useState<DocumentSubTab | null>(null);
  const [requestedStructureTab, setRequestedStructureTab] = useState<StructureSubTab | null>(null);

  // Reset manual override whenever the selection composition changes
  const selectionSignature = `${selectedAtoms.length}:${selectedBonds.length}:${selectedTexts.length}:${selectedArrows.length}:${selectedBrackets.length}:${selectedShapes.length}`;
  useEffect(() => {
    setManualCategory(null);
    setRequestedDocTab(null);
    setRequestedStructureTab(null);
  }, [selectionSignature]);

  useEffect(() => {
    const onFocusSection = (ev: Event) => {
      const detail = (ev as CustomEvent<InspectorFocusRequest>).detail;
      if (!detail) return;
      if (detail.target === 'analysis' || detail.target === 'properties' || detail.target === 'nmr') {
        if (hasStructure) {
          setManualCategory('structure');
          setRequestedStructureTab('nmr');
        } else {
          setManualCategory('document');
          setRequestedDocTab('analysis');
        }
      } else if (detail.target === 'diagnostics') {
        if (hasStructure) {
          setManualCategory('structure');
          setRequestedStructureTab('format');
        } else {
          setManualCategory('document');
          setRequestedDocTab('analysis');
        }
      } else if (detail.target === 'naming') {
        setManualCategory('document');
        setRequestedDocTab('lab');
      } else if (detail.target === 'structure_props') {
        if (hasBracket && !hasStructure) {
          setManualCategory('bracket');
        } else if (hasStructure) {
          setManualCategory('structure');
          setRequestedStructureTab('format');
        }
      } else if (detail.target === 'font') {
        if (hasText) {
          setManualCategory('text');
        } else {
          setManualCategory('document');
          setRequestedDocTab('style');
        }
      } else if (detail.target === 'color') {
        if (availableCategories.length === 0) {
          setManualCategory('document');
          setRequestedDocTab('style');
        } else if (hasStructure && availableCategories.length === 1) {
          setManualCategory('structure');
          setRequestedStructureTab('format');
        }
      }
    };
    window.addEventListener(INSPECTOR_FOCUS_EVENT, onFocusSection);
    return () => window.removeEventListener(INSPECTOR_FOCUS_EVENT, onFocusSection);
  }, [hasStructure, hasBracket, hasText, availableCategories.length]);

  const activeCategory: ContextCategory =
    manualCategory &&
    (manualCategory === 'document' ||
      manualCategory === 'arrange' ||
      availableCategories.includes(manualCategory))
      ? manualCategory
      : autoPrimaryCategory;

  const accent = CATEGORY_ACCENTS[activeCategory];

  const renderCategoryIcon = (cat: ContextCategory) => {
    switch (cat) {
      case 'structure':
        return <AtomIcon className="w-3.5 h-3.5" />;
      case 'text':
        return <Type className="w-3.5 h-3.5" />;
      case 'arrow':
        return <MoveRight className="w-3.5 h-3.5" />;
      case 'bracket':
        return <Brackets className="w-3.5 h-3.5" />;
      case 'shape':
        return <Square className="w-3.5 h-3.5" />;
      case 'arrange':
        return <Layers className="w-3.5 h-3.5" />;
      default:
        return <FileSliders className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div
      data-typography-control="true"
      className="h-full bg-white flex flex-col overflow-hidden select-none text-xs text-slate-700"
    >
      {/* Contextual Ribbon Header Banner */}
      <div
        className={`px-3 py-2 border-b border-l-4 ${accent.border} ${accent.badgeBg} flex items-center justify-between shrink-0`}
      >
        <div className={`font-bold text-[11px] flex items-center gap-1.5 ${accent.badgeText}`}>
          {renderCategoryIcon(activeCategory)}
          <span>{t(`plugin_inspector.banner_${activeCategory}`, accent.title)}</span>
        </div>
        {totalEntityCount > 0 && (
          <div className="flex items-center gap-1">
            {activeCategory !== 'document' && (
              <button
                type="button"
                onClick={() => setManualCategory('document')}
                className="text-[10px] px-1.5 py-0.5 rounded bg-white/90 hover:bg-white border border-slate-200/80 text-slate-600"
                title={t('inspector.switch_to_doc_Hint', 'View Document Style & Analysis')}
              >
                {t('inspector.doc_pill', 'Doc')}
              </button>
            )}
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/90 border border-slate-200/80 text-slate-600">
              {totalEntityCount} sel
            </span>
          </div>
        )}
      </div>

      {/* Always-Ready Collapsible CAD Geometry & Measurement Strip */}
      <LiveGeometryStrip />

      {/* Category Switcher Pills when multiple entity types (or >= 2 objects) are selected */}
      {(availableCategories.length > 1 || totalEntityCount >= 2 || manualCategory === 'document') &&
        totalEntityCount > 0 && (
          <div className="px-2.5 py-1.5 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-1 shrink-0">
            {totalEntityCount >= 2 && (
              <button
                type="button"
                onClick={() => setManualCategory('arrange')}
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex items-center gap-1 border transition-colors ${
                  activeCategory === 'arrange'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>{t('inspector.cat_arrange', 'Arrange')}</span>
              </button>
            )}
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setManualCategory(cat)}
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize flex items-center gap-1 border transition-colors ${
                  activeCategory === cat
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {renderCategoryIcon(cat)}
                <span>{t(`inspector.cat_${cat}`, cat)}</span>
              </button>
            ))}
          </div>
        )}

      {/* Active Contextual Tool Body */}
      <div className="flex-1 p-2.5 overflow-y-auto space-y-3">
        {activeCategory === 'document' && (
          <ContextualDocumentPane requestedTab={requestedDocTab} />
        )}
        {activeCategory === 'arrange' && <ArrangeMultiSelectSection />}
        {activeCategory === 'structure' && (
          <ContextualStructurePane
            selectedAtoms={selectedAtoms}
            selectedBonds={selectedBonds}
            requestedSubTab={requestedStructureTab}
          />
        )}
        {activeCategory === 'text' && <TextContextSection selectedTexts={selectedTexts} />}
        {activeCategory === 'arrow' && (
          <ReactionArrowContextSection selectedArrows={selectedArrows} />
        )}
        {activeCategory === 'bracket' && (
          <BracketContextSection selectedBrackets={selectedBrackets} />
        )}
        {activeCategory === 'shape' && (
          <GraphicShapeContextSection selectedShapes={selectedShapes} />
        )}
      </div>
    </div>
  );
};
