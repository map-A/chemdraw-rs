import React, { useState, useEffect } from 'react';
import { documentStore } from '@/store';
import type { DrawingBracket } from '@/types/chem';
import { useTranslation } from '@/i18n';

type RepeatPatternChoice = 'HeadToTail' | 'HeadToHead' | 'Either';
type FlipTypeChoice = 'NoFlip' | 'Flip' | 'Unspecified';

export const BracketPropertiesModal: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [targetBracketId, setTargetBracketId] = useState<number | null>(null);

  const [usage, setUsage] = useState<string>('SRU');
  const [repeatPattern, setRepeatPattern] = useState<RepeatPatternChoice>('HeadToTail');
  const [flipType, setFlipType] = useState<FlipTypeChoice>('NoFlip');
  const [subscript, setSubscript] = useState<string>('n');

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const customEvent = e as CustomEvent<{ bracketId?: number }>;
      let brkId = customEvent.detail?.bracketId;

      const mol = documentStore.molecule;
      if (!brkId && mol.brackets && mol.brackets.length > 0) {
        brkId = mol.brackets[0].id;
      }

      if (brkId && mol.brackets) {
        const brk = mol.brackets.find((b: DrawingBracket) => b.id === brkId);
        if (brk) {
          setTargetBracketId(brk.id);
          setUsage(brk.usage || 'SRU');
          setRepeatPattern(brk.repeat_pattern || 'HeadToTail');
          setFlipType(brk.flip_type || 'NoFlip');
          setSubscript(brk.subscript || 'n');
        }
      }
      setIsOpen(true);
    };

    window.addEventListener('chemdraw-open-bracket-properties', handleOpen);
    return () => window.removeEventListener('chemdraw-open-bracket-properties', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleSave = () => {
    if (targetBracketId !== null) {
      documentStore.updateBracket(targetBracketId, {
        usage,
        repeat_pattern: repeatPattern,
        flip_type: flipType,
        subscript: subscript.trim() || undefined,
      });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-[440px] bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base font-semibold text-slate-800">
              {t('plugin.bracket_props.title', 'Bracket Properties')}
            </span>
            {targetBracketId !== null && (
              <span className="px-2 py-0.5 text-[11px] font-mono bg-sky-100 text-sky-800 rounded font-medium">
                #{targetBracketId}
              </span>
            )}
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors p-1"
            title={t('action.close', 'Close')}
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block font-medium text-slate-600 mb-1">
              {t('plugin.bracket_props.usage', 'Bracket Usage')}
            </label>
            <select
              value={usage}
              onChange={(e) => setUsage(e.target.value)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
            >
              <optgroup label={t('plugin.bracket_props.grp_basic', 'Basic Polymers')}>
                <option value="SRU">{t('plugin.bracket_props.u_sru', 'SRU (Structural Repeating Unit - n)')}</option>
                <option value="Mer">{t('plugin.bracket_props.u_mer', 'Mer (mer)')}</option>
                <option value="Monomer">{t('plugin.bracket_props.u_monomer', 'Monomer (mon)')}</option>
                <option value="AnyPolymer">{t('plugin.bracket_props.u_anyp', 'Any Polymer (anyp)')}</option>
              </optgroup>
              <optgroup label={t('plugin.bracket_props.grp_copolymers', 'Copolymers')}>
                <option value="Copolymer">{t('plugin.bracket_props.u_co', 'Copolymer (co)')}</option>
                <option value="CopolymerAlt">{t('plugin.bracket_props.u_alt', 'Copolymer, alternating (alt)')}</option>
                <option value="CopolymerBlk">{t('plugin.bracket_props.u_blk', 'Copolymer, block (blk)')}</option>
                <option value="CopolymerRan">{t('plugin.bracket_props.u_ran', 'Copolymer, random (ran)')}</option>
                <option value="Graft">{t('plugin.bracket_props.u_grf', 'Graft (grf)')}</option>
                <option value="Crosslink">{t('plugin.bracket_props.u_xl', 'Crosslink (xl)')}</option>
              </optgroup>
              <optgroup label={t('plugin.bracket_props.grp_mixtures', 'Mixtures & Complexes')}>
                <option value="Component">{t('plugin.bracket_props.u_comp', 'Component (c)')}</option>
                <option value="MixtureOrd">{t('plugin.bracket_props.u_mix_ord', 'Mixture, ordered (f)')}</option>
                <option value="MixtureUnord">{t('plugin.bracket_props.u_mix_unord', 'Mixture, unordered (mix)')}</option>
                <option value="Modification">{t('plugin.bracket_props.u_mod', 'Modification (mod)')}</option>
                <option value="MultipleGroup">{t('plugin.bracket_props.u_mul', 'Multiple Group (#)')}</option>
                <option value="Generic">{t('plugin.bracket_props.u_gen', 'Generic')}</option>
              </optgroup>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium text-slate-600 mb-1">
                {t('plugin.bracket_props.repeat_pattern', 'Repeat Pattern')}
              </label>
              <select
                value={repeatPattern}
                onChange={(e) => setRepeatPattern(e.target.value as RepeatPatternChoice)}
                className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
              >
                <option value="HeadToTail">{t('plugin.bracket_props.rp_ht', 'Head-to-Tail')}</option>
                <option value="HeadToHead">{t('plugin.bracket_props.rp_hh', 'Head-to-Head')}</option>
                <option value="Either">{t('plugin.bracket_props.rp_either', 'Either / Unknown')}</option>
              </select>
            </div>

            <div>
              <label className="block font-medium text-slate-600 mb-1">
                {t('plugin.bracket_props.flip_type', 'Flip Type')}
              </label>
              <select
                value={flipType}
                onChange={(e) => setFlipType(e.target.value as FlipTypeChoice)}
                className="w-full px-2.5 py-1.5 border border-slate-300 rounded bg-white text-xs focus:outline-none focus:border-sky-500"
              >
                <option value="NoFlip">{t('plugin.bracket_props.ft_no_flip', 'No Flip')}</option>
                <option value="Flip">{t('plugin.bracket_props.ft_flip', 'Flip')}</option>
                <option value="Unspecified">{t('plugin.atom_props.opt_unspecified', 'Unspecified')}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">
              {t('plugin.bracket_props.subscript', 'Repeat Count / Subscript')}
            </label>
            <input
              type="text"
              value={subscript}
              onChange={(e) => setSubscript(e.target.value)}
              className="w-full px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs focus:outline-none focus:border-sky-500"
              placeholder={t('plugin.bracket_props.subscript_placeholder', 'e.g. n, x, 2-4, 50-100, MW: 50,000')}
            />
          </div>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <button
            onClick={() => {
              setUsage('SRU');
              setRepeatPattern('HeadToTail');
              setFlipType('NoFlip');
              setSubscript('n');
            }}
            className="px-3 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
          >
            {t('plugin.page_setup.reset_defaults', 'Use Defaults')}
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {t('action.cancel', 'Cancel')}
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium shadow-sm transition-colors"
            >
              {t('action.apply', 'Apply')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
