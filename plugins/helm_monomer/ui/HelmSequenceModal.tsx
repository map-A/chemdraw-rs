import React, { useState, useEffect } from 'react';
import { X, Dna, Sparkles } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { useDocumentStore } from '@/store';
import { docStampHelmSequence } from '@/api/modules/domainCalculations';

interface HelmSequenceModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const HelmSequenceModal: React.FC<HelmSequenceModalProps> = ({
  isOpen: propIsOpen,
  onClose: propOnClose,
}) => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = propIsOpen !== undefined ? propIsOpen : internalOpen;
  const handleClose = () => {
    setInternalOpen(false);
    propOnClose?.();
  };

  const [seqType, setSeqType] = useState<'peptide' | 'rna' | 'dna'>('peptide');
  const [sequenceInput, setSequenceInput] = useState('Ala-Gly-Val-Phe');
  const [polymerize, setPolymerize] = useState(true);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const handleOpen = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{ prefillText?: string; suggestedType?: string } | undefined>
      ).detail;
      if (detail?.prefillText !== undefined && detail.prefillText.trim().length > 0) {
        setSequenceInput(detail.prefillText.trim());
      }
      if (
        detail?.suggestedType === 'dna' ||
        detail?.suggestedType === 'rna' ||
        detail?.suggestedType === 'peptide'
      ) {
        setSeqType(detail.suggestedType);
      }
      setStatusMessage(null);
      setInternalOpen(true);
    };
    window.addEventListener('open_helm_sequence_builder', handleOpen);
    window.addEventListener('chemdraw-open-helm-sequence-builder', handleOpen);
    return () => {
      window.removeEventListener('open_helm_sequence_builder', handleOpen);
      window.removeEventListener('chemdraw-open-helm-sequence-builder', handleOpen);
    };
  }, []);

  if (!isOpen) return null;

  const PRESETS = [
    { label: t('plugin.helm.preset_enkephalin', 'Leu-Enkephalin'), type: 'peptide' as const, seq: 'Tyr-Gly-Gly-Phe-Leu' },
    { label: t('plugin.helm.preset_glutathione', 'Glutathione'), type: 'peptide' as const, seq: 'Glu-Cys-Gly' },
    { label: t('plugin.helm.preset_oxytocin', 'Oxytocin Fragment'), type: 'peptide' as const, seq: 'Cys-Tyr-Ile-Gln-Asn-Cys' },
    { label: t('plugin.helm.preset_rna_aug', 'RNA Start Codon (AUG)'), type: 'rna' as const, seq: 'A-U-G' },
    { label: t('plugin.helm.preset_dna_probe', 'DNA Oligo Probe'), type: 'dna' as const, seq: 'A-T-C-G-G-A' },
  ];

  const handleApplyPreset = (item: (typeof PRESETS)[0]) => {
    setSeqType(item.type);
    setSequenceInput(item.seq);
  };

  const handleBuild = async () => {
    const input = sequenceInput.trim();
    if (!input) return;
    const doc = store.ensureDoc();

    try {
      const res = await docStampHelmSequence(doc.id, input, seqType);
      if (res) {
        await store.syncBackendState(doc.id, res.document_state);
      }
      setStatusMessage({
        text: t('plugin.helm.build_success', 'Biopolymer built and stamped onto canvas'),
        type: 'success',
      });
      setTimeout(() => {
        handleClose();
      }, 600);
    } catch (err: unknown) {
      setStatusMessage({
        text: t('plugin.helm.build_failed', 'Build failed: {err}', { err: String(err) }),
        type: 'error',
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 select-none">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-teal-700 via-sky-700 to-indigo-800 text-white">
          <div className="flex items-center gap-2">
            <Dna className="w-5 h-5 text-teal-300" />
            <h3 className="text-sm font-semibold tracking-wide">
              {t('plugin.helm.modal_title', 'HELM Sequence & Biopolymer Builder')}
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="p-1 rounded-md text-sky-100 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs text-slate-700">
          <div>
            <label className="block font-medium text-slate-700 mb-1.5">
              {t('plugin.helm.polymer_type', 'Polymer Type')}
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSeqType('peptide')}
                className={`flex-1 py-1.5 rounded-lg border text-center font-medium transition-all ${
                  seqType === 'peptide'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-200 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                {t('plugin.helm.type_peptide', 'Peptide / Protein')}
              </button>
              <button
                type="button"
                onClick={() => setSeqType('rna')}
                className={`flex-1 py-1.5 rounded-lg border text-center font-medium transition-all ${
                  seqType === 'rna'
                    ? 'border-purple-500 bg-purple-50 text-purple-800 ring-2 ring-purple-200 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                {t('plugin.helm.type_rna', 'RNA Oligonucleotide')}
              </button>
              <button
                type="button"
                onClick={() => setSeqType('dna')}
                className={`flex-1 py-1.5 rounded-lg border text-center font-medium transition-all ${
                  seqType === 'dna'
                    ? 'border-sky-500 bg-sky-50 text-sky-800 ring-2 ring-sky-200 shadow-2xs'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                }`}
              >
                {t('plugin.helm.type_dna', 'DNA Oligonucleotide')}
              </button>
            </div>
          </div>

          <div>
            <label className="block font-medium text-slate-600 mb-1">
              {t('plugin.helm.presets_label', 'Model Presets')}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(p)}
                  className="px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-[10.5px] text-slate-700 transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="font-medium text-slate-700">
                {t('plugin.helm.seq_input_label', 'Sequence (3-letter, 1-letter, or HELM 1.0)')}
              </label>
              <span className="text-[10px] text-slate-400 font-mono">
                Ala-Gly-Val / PEPTIDE1&#123;A.G.V&#125;$$$$
              </span>
            </div>
            <textarea
              rows={3}
              value={sequenceInput}
              onChange={(e) => setSequenceInput(e.target.value)}
              placeholder={t('plugin.helm.seq_placeholder', 'Enter peptide or nucleic acid sequence...')}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 font-mono text-[11px] outline-none"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80 flex items-center justify-between">
            <div>
              <div className="font-medium text-slate-800">
                {t('plugin.helm.polymerize_title', 'Covalent Condensation Polymerization')}
              </div>
              <div className="text-[10px] text-slate-500">
                {t(
                  'plugin.helm.polymerize_desc',
                  'Links monomers via amide bonds (peptides) or 3\'-5\' phosphodiester bonds (nucleic acids)'
                )}
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={polymerize}
                onChange={(e) => setPolymerize(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-600"></div>
            </label>
          </div>

          {statusMessage && (
            <div
              className={`p-2.5 rounded-lg text-xs font-medium ${
                statusMessage.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              {statusMessage.text}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-5 py-3 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            onClick={handleClose}
            className="px-3.5 py-1.5 rounded-md border border-slate-300 text-slate-600 hover:bg-slate-100 text-xs transition-colors"
          >
            {t('common.cancel', 'Cancel')}
          </button>
          <button
            type="button"
            onClick={handleBuild}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-medium text-xs shadow-2xs transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('plugin.helm.build_btn', 'Build & Insert')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
