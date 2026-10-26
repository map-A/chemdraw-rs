import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import type { DrawingShape } from '@/types/chem';

interface OrbitalDef {
  id: string;
  name: string;
  title: string;
  svgPath: string;
  width: number;
  height: number;
  fillColor: string;
  strokeColor: string;
  previewSvg: string;
  description: string;
}

const ORBITAL_LIBRARY: OrbitalDef[] = [
  {
    id: 's_orbital',
    name: 's 轨道 (Spherical)',
    title: '球对称 s 电子轨道',
    width: 44,
    height: 44,
    svgPath: 'M 22 2 A 20 20 0 1 1 21.99 2 Z',
    fillColor: 'rgba(56, 189, 248, 0.25)',
    strokeColor: '#0284c7',
    previewSvg: '<svg viewBox="0 0 44 44" width="36" height="36"><circle cx="22" cy="22" r="18" fill="rgba(56, 189, 248, 0.25)" stroke="#0284c7" stroke-width="1.6"/><text x="22" y="25" text-anchor="middle" font-size="11" fill="#0369a1" font-weight="bold">s</text></svg>',
    description: '各向同性球形电子云，包含正相位常数'
  },
  {
    id: 'p_orbital_v',
    name: 'p 垂直哑铃 (p-Vertical)',
    title: '垂直方向哑铃形 pz 轨道',
    width: 32,
    height: 64,
    // Top lobe (shaded +), bottom lobe (unshaded -)
    svgPath: 'M 16 32 C 6 22 8 4 16 2 C 24 4 26 22 16 32 Z M 16 32 C 6 42 8 60 16 62 C 24 60 26 42 16 32 Z',
    fillColor: 'rgba(14, 165, 233, 0.35)',
    strokeColor: '#0369a1',
    previewSvg: '<svg viewBox="0 0 32 64" width="20" height="40"><path d="M 16 32 C 6 22 8 4 16 2 C 24 4 26 22 16 32 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><path d="M 16 32 C 6 42 8 60 16 62 C 24 60 26 42 16 32 Z" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/><text x="16" y="20" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">+</text><text x="16" y="52" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">−</text></svg>',
    description: '标准哑铃形对瓣，正负相位反称分布'
  },
  {
    id: 'p_orbital_h',
    name: 'p 水平哑铃 (p-Horizontal)',
    title: '水平方向哑铃形 px 轨道',
    width: 64,
    height: 32,
    svgPath: 'M 32 16 C 22 6 4 8 2 16 C 4 24 22 26 32 16 Z M 32 16 C 42 6 60 8 62 16 C 60 24 42 26 32 16 Z',
    fillColor: 'rgba(14, 165, 233, 0.35)',
    strokeColor: '#0369a1',
    previewSvg: '<svg viewBox="0 0 64 32" width="40" height="20"><path d="M 32 16 C 22 6 4 8 2 16 C 4 24 22 26 32 16 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.4"/><path d="M 32 16 C 42 6 60 8 62 16 C 60 24 42 26 32 16 Z" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/><text x="16" y="19" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">+</text><text x="48" y="19" text-anchor="middle" font-size="9" fill="#075985" font-weight="bold">−</text></svg>',
    description: '水平方向哑铃对瓣，适合表达 σ 键或共轭 π 体系'
  },
  {
    id: 'single_lobe',
    name: '单杂化瓣 (sp³ Hybrid)',
    title: '单瓣杂化轨道 (定向配位/孤对电子)',
    width: 28,
    height: 48,
    svgPath: 'M 14 46 C 4 36 6 6 14 2 C 22 6 24 36 14 46 Z',
    fillColor: 'rgba(168, 85, 247, 0.35)',
    strokeColor: '#9333ea',
    previewSvg: '<svg viewBox="0 0 28 48" width="20" height="34"><path d="M 14 46 C 4 36 6 6 14 2 C 22 6 24 36 14 46 Z" fill="#c084fc" stroke="#7e22ce" stroke-width="1.4"/><text x="14" y="24" text-anchor="middle" font-size="8" fill="#581c87" font-weight="bold">sp³</text></svg>',
    description: '四面体等方向单侧强极性杂化瓣，常用作孤对电子'
  },
  {
    id: 'd_orbital_clover',
    name: 'd 四叶草 (d-Clover)',
    title: '四瓣正交 dxy / dx²-y² 轨道',
    width: 56,
    height: 56,
    svgPath: 'M 28 28 C 18 18 10 6 20 2 C 30 -2 38 18 28 28 Z M 28 28 C 38 38 46 50 36 54 C 26 58 18 38 28 28 Z M 28 28 C 18 38 6 46 2 36 C -2 26 18 18 28 28 Z M 28 28 C 38 18 50 6 54 16 C 58 26 38 38 28 28 Z',
    fillColor: 'rgba(234, 88, 12, 0.3)',
    strokeColor: '#c2410c',
    previewSvg: '<svg viewBox="0 0 56 56" width="36" height="36"><g transform="rotate(45 28 28)"><path d="M 28 28 C 18 16 20 4 28 4 C 36 4 38 16 28 28 Z" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/><path d="M 28 28 C 18 40 20 52 28 52 C 36 52 38 40 28 28 Z" fill="#fdba74" stroke="#c2410c" stroke-width="1.2"/><path d="M 28 28 C 16 18 4 20 4 28 C 4 36 16 38 28 28 Z" fill="#ffffff" stroke="#c2410c" stroke-width="1.2"/><path d="M 28 28 C 40 18 52 20 52 28 C 52 36 40 38 28 28 Z" fill="#ffffff" stroke="#c2410c" stroke-width="1.2"/></g></svg>',
    description: '过渡金属 4 叶瓣中心对称 d 轨道'
  },
  {
    id: 'd_z2',
    name: 'dz² 环带轨道 (dz² Lobe & Torus)',
    title: '垂直对瓣伴随中心环形 Donut 圈',
    width: 44,
    height: 64,
    svgPath: 'M 22 32 C 12 22 14 4 22 2 C 30 4 32 22 22 32 Z M 22 32 C 12 42 14 60 22 62 C 30 60 32 42 22 32 Z M 22 26 A 16 6 0 1 1 21.99 26 Z',
    fillColor: 'rgba(234, 88, 12, 0.25)',
    strokeColor: '#c2410c',
    previewSvg: '<svg viewBox="0 0 44 64" width="24" height="36"><path d="M 22 32 C 12 22 14 4 22 2 C 30 4 32 22 22 32 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.4"/><path d="M 22 32 C 12 42 14 60 22 62 C 30 60 32 42 22 32 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="1.4"/><ellipse cx="22" cy="32" rx="18" ry="6" fill="rgba(254, 215, 170, 0.7)" stroke="#c2410c" stroke-width="1.4"/></svg>',
    description: '轴向 dz² 哑铃瓣加赤道环形电子甜甜圈'
  },
  {
    id: 'pi_cloud',
    name: 'π 离域云 (Pi Conjugation)',
    title: '芳香环上方离域大 π 电子云',
    width: 60,
    height: 30,
    svgPath: 'M 30 2 A 28 12 0 1 1 29.99 2 Z',
    fillColor: 'rgba(16, 185, 129, 0.25)',
    strokeColor: '#059669',
    previewSvg: '<svg viewBox="0 0 60 30" width="38" height="20"><ellipse cx="30" cy="15" rx="26" ry="11" fill="rgba(16, 185, 129, 0.25)" stroke="#059669" stroke-width="1.4" stroke-dasharray="3,2"/><text x="30" y="19" text-anchor="middle" font-size="10" fill="#047857" font-weight="bold">π</text></svg>',
    description: '多中心离域 π 电子云环'
  }
];

export const OrbitalsToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [selectedOrbId, setSelectedOrbId] = useState<string>('p_orbital_v');
  const [shadeColor, setShadeColor] = useState<string>('#38bdf8');

  const handlePlaceOrbital = (def: OrbitalDef) => {
    setSelectedOrbId(def.id);
    const doc = store.activeDoc;
    if (!doc) return;

    let targetX = 200;
    let targetY = 150;

    // Check if an atom is selected, attach orbital centered on atom!
    if (doc.selectedAtomIds.size > 0) {
      const firstId = Array.from(doc.selectedAtomIds)[0];
      const atom = doc.molecule.atoms.find(a => a.id === firstId);
      if (atom) {
        targetX = atom.pos[0];
        targetY = atom.pos[1];
      }
    } else if (doc.molecule.atoms.length > 0) {
      // Near average center
      const xs = doc.molecule.atoms.map(a => a.pos[0]);
      const ys = doc.molecule.atoms.map(a => a.pos[1]);
      targetX = (Math.min(...xs) + Math.max(...xs)) / 2 + 60;
      targetY = (Math.min(...ys) + Math.max(...ys)) / 2;
    }

    const startPos: [number, number] = [
      Math.round(targetX - def.width / 2),
      Math.round(targetY - def.height / 2)
    ];
    const endPos: [number, number] = [
      Math.round(targetX + def.width / 2),
      Math.round(targetY + def.height / 2)
    ];

    const shapeData: Partial<DrawingShape> = {
      shape_type: 'path',
      start_pos: startPos,
      end_pos: endPos,
      fill_color: def.fillColor,
      stroke_color: def.strokeColor,
      line_width: 1.5,
      svg_path: def.svgPath
    };

    store.addDrawingShape(shapeData);

    window.dispatchEvent(
      new CustomEvent('chemdraw-notification', {
        detail: {
          message: `已置入 [${def.name}] 矢量轨道图元至画布`,
          type: 'success'
        }
      })
    );
  };

  return (
    <DockableToolbarFrame toolbarId="orbitals" title="原子分子轨道 (Orbitals)" defaultWidth={230} minWidth={190}>
      <div className="flex flex-col gap-2 w-full select-none text-xs p-1">
        <div className="text-[10px] text-slate-500 font-medium">
          点击直接置入轨道图元；若选中原子，将自动居中附着：
        </div>

        {/* Orbitals 2-Column Grid */}
        <div className="grid grid-cols-2 gap-1.5 max-h-72 overflow-y-auto p-1 bg-slate-50/70 rounded-lg border border-slate-200">
          {ORBITAL_LIBRARY.map(orb => {
            const isSelected = selectedOrbId === orb.id;
            return (
              <button
                key={orb.id}
                onClick={() => handlePlaceOrbital(orb)}
                className={`p-1.5 rounded-lg border transition-all flex flex-col items-center justify-between text-center gap-1 group shadow-2xs hover:scale-[1.02] active:scale-[0.98] ${
                  isSelected
                    ? 'bg-sky-50/90 border-sky-400 ring-1 ring-sky-300'
                    : 'bg-white hover:bg-slate-50 border-slate-200'
                }`}
                title={`${orb.title}\n${orb.description}\n点击放置到画稿`}
              >
                <div
                  className="w-full h-12 flex items-center justify-center pointer-events-none"
                  dangerouslySetInnerHTML={{ __html: orb.previewSvg }}
                />
                <span className="text-[10px] font-bold text-slate-700 truncate w-full group-hover:text-sky-700">
                  {orb.name.split(' (')[0]}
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
