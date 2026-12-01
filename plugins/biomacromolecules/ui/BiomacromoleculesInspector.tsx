import React, { useState, useEffect } from 'react';
import { Dna, Layers } from 'lucide-react';
import { useTranslation } from '@/i18n';
import { useDocumentStore } from '@/store';
import {
  bioAnalyzeSequence,
  docStampHelmSequence,
  type BioSequenceStatsDto,
} from '@/api/modules/domainCalculations';
import { notificationService } from '@/services/notificationService';

export const BiomacromoleculesInspector: React.FC = () => {
  const { t } = useTranslation();
  const store = useDocumentStore();
  const [sequence, setSequence] = useState('ACDEFGHIKLMNPQRSTVWY');
  const [helmId, setHelmId] = useState('PEPTIDE1{A.C.D.E.F.G.H.I.K.L.M.N.P.Q.R.S.T.V.W.Y}$$$$');
  const [stats, setStats] = useState<BioSequenceStatsDto>({
    clean_sequence: 'ACDEFGHIKLMNPQRSTVWY',
    length: 20,
    molecular_weight: 2395.7,
    isoelectric_point: 6.45,
    extinction_280: 7115,
    helm_notation: 'PEPTIDE1{A.C.D.E.F.G.H.I.K.L.M.N.P.Q.R.S.T.V.W.Y}$$$$',
  });

  useEffect(() => {
    let active = true;
    bioAnalyzeSequence(sequence)
      .then((res) => {
        if (active && res) {
          setStats(res);
          setHelmId(res.helm_notation);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [sequence]);

  const handleStampPeptide = async () => {
    const doc = store.ensureDoc();
    if (!stats.clean_sequence) return;
    try {
      const res = await docStampHelmSequence(doc.id, stats.clean_sequence, 'peptide');
      if (res) {
        await store.syncBackendState(doc.id, res.document_state);
        notificationService.success(
          t('plugin.bio.stamped_toast', 'Stamped polypeptide chain ({count} residues)', {
            count: stats.length,
          }),
          { source: 'Biopolymer' }
        );
      }
    } catch (err) {
      notificationService.warn(String(err), { source: 'Biopolymer' });
    }
  };

  return (
    <div className="space-y-2 border border-slate-200 rounded-lg p-2.5 bg-slate-50/70 select-none text-xs">
      <div className="flex items-center justify-between border-b border-slate-200 pb-1.5">
        <div className="flex items-center gap-1.5 text-teal-700 font-bold">
          <Dna className="w-4 h-4 text-teal-600" />
          <span>{t('plugin.bio.title', 'Biomacromolecules & HELM')}</span>
        </div>
        <button
          onClick={handleStampPeptide}
          className="px-2 py-0.5 rounded bg-white hover:bg-slate-100 border border-slate-200 text-teal-800 text-[10px] font-semibold flex items-center gap-1 shadow-2xs"
          title={t('plugin.bio.stamp_tooltip', 'Stamp polypeptide topology onto canvas')}
        >
          <Layers className="w-3 h-3 text-teal-600" />
          <span>{t('plugin.bio.stamp_btn', 'Insert')}</span>
        </button>
      </div>

      <div className="space-y-1.5 pt-0.5">
        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
            {t('plugin.bio.fasta_label', 'Amino Acid Sequence (FASTA):')}
          </label>
          <input
            type="text"
            value={sequence}
            onChange={(e) => setSequence(e.target.value.toUpperCase())}
            className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-mono text-teal-900 font-bold tracking-wider focus:border-teal-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="text-[10px] text-slate-500 font-semibold block mb-0.5">
            {t('plugin.bio.helm_label', 'HELM Polymer Notation:')}
          </label>
          <input
            type="text"
            value={helmId}
            onChange={(e) => setHelmId(e.target.value)}
            className="w-full px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-mono text-slate-600 focus:border-teal-500 focus:outline-none truncate"
          />
        </div>

        <div className="p-2 bg-teal-50/70 border border-teal-200 rounded grid grid-cols-3 gap-1.5 text-teal-950 font-mono text-[10px]">
          <div>
            <div className="text-slate-500">{t('plugin.bio.residue_len', 'Length:')}</div>
            <div className="font-bold text-xs">{stats.length} aa</div>
          </div>
          <div>
            <div className="text-slate-500">{t('plugin.bio.mw', 'MW:')}</div>
            <div className="font-bold text-xs">{stats.molecular_weight.toFixed(1)} Da</div>
          </div>
          <div>
            <div className="text-slate-500">{t('plugin.bio.pi', 'pI:')}</div>
            <div className="font-bold text-xs">~{stats.isoelectric_point.toFixed(2)}</div>
          </div>
          <div className="col-span-3 pt-1 border-t border-teal-200/60 flex items-center justify-between text-[9px] text-teal-800">
            <span>
              {t('plugin.bio.ext280', 'Extinction ε280:')} <strong>{stats.extinction_280}</strong> M⁻¹ cm⁻¹
            </span>
            <span>
              {t('plugin.bio.phys_charge', 'pH 7.4 Charge:')}{' '}
              <strong>{stats.isoelectric_point > 7.4 ? '+' : '−'}</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
