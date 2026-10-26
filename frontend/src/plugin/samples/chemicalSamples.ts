import type { Molecule } from '../../types/chem';

export interface ChemicalSampleItem {
  id: string;
  commandId: string;
  name: string;
  category: string;
  description: string;
  molecule: Molecule;
}

/**
 * 1. 阿司匹林全合成路线 (Aspirin Total Synthesis)
 * 水杨酸 (Salicylic Acid) + 乙酸酐 (Acetic Anhydride) -> 阿司匹林 (Acetylsalicylic Acid) + 乙酸 (Acetic Acid)
 */
export const SAMPLE_ASPIRIN_SYNTHESIS: ChemicalSampleItem = {
  id: 'aspirin_synthesis',
  commandId: 'file.sample_aspirin_synthesis',
  name: '阿司匹林全合成路线 (Aspirin Total Synthesis)',
  category: '有机合成经典反应',
  description: '水杨酸与乙酸酐在酸催化下的乙酰化反应方程式，含反应物、试剂箭头、产物与产率条件标注。',
  molecule: {
    atoms: [
      // --- 水杨酸 (Salicylic Acid) ---
      { id: 1, element: 'C', pos: [120, 320], charge: 0 },
      { id: 2, element: 'C', pos: [155, 300], charge: 0 },
      { id: 3, element: 'C', pos: [190, 320], charge: 0 },
      { id: 4, element: 'C', pos: [190, 360], charge: 0 },
      { id: 5, element: 'C', pos: [155, 380], charge: 0 },
      { id: 6, element: 'C', pos: [120, 360], charge: 0 },
      { id: 7, element: 'O', pos: [85, 300], charge: 0 },  // -OH
      { id: 8, element: 'C', pos: [155, 260], charge: 0 },  // -COOH
      { id: 9, element: 'O', pos: [190, 240], charge: 0 },  // =O
      { id: 10, element: 'O', pos: [120, 240], charge: 0 }, // -OH

      // --- 乙酸酐 (Acetic Anhydride) ---
      { id: 11, element: 'C', pos: [270, 320], charge: 0 },
      { id: 12, element: 'C', pos: [305, 300], charge: 0 },
      { id: 13, element: 'O', pos: [305, 260], charge: 0 }, // =O
      { id: 14, element: 'O', pos: [340, 320], charge: 0 }, // -O-
      { id: 15, element: 'C', pos: [375, 300], charge: 0 },
      { id: 16, element: 'O', pos: [375, 260], charge: 0 }, // =O
      { id: 17, element: 'C', pos: [410, 320], charge: 0 },

      // --- 阿司匹林 (Acetylsalicylic Acid / Aspirin) ---
      { id: 21, element: 'C', pos: [590, 320], charge: 0 },
      { id: 22, element: 'C', pos: [625, 300], charge: 0 },
      { id: 23, element: 'C', pos: [660, 320], charge: 0 },
      { id: 24, element: 'C', pos: [660, 360], charge: 0 },
      { id: 25, element: 'C', pos: [625, 380], charge: 0 },
      { id: 26, element: 'C', pos: [590, 360], charge: 0 },
      { id: 27, element: 'O', pos: [555, 300], charge: 0 },  // -O-
      { id: 28, element: 'C', pos: [530, 320], charge: 0 },  // -C(=O)
      { id: 29, element: 'O', pos: [530, 360], charge: 0 },  // =O
      { id: 30, element: 'C', pos: [500, 300], charge: 0 },  // -CH3
      { id: 31, element: 'C', pos: [625, 260], charge: 0 },  // -COOH
      { id: 32, element: 'O', pos: [660, 240], charge: 0 },  // =O
      { id: 33, element: 'O', pos: [590, 240], charge: 0 },  // -OH

      // --- 乙酸 (Acetic Acid) ---
      { id: 41, element: 'C', pos: [750, 320], charge: 0 },
      { id: 42, element: 'C', pos: [785, 300], charge: 0 },
      { id: 43, element: 'O', pos: [785, 260], charge: 0 }, // =O
      { id: 44, element: 'O', pos: [820, 320], charge: 0 }, // -OH
    ],
    bonds: [
      // 水杨酸苯环与侧链
      { id: 1, source: 1, target: 2, bond_type: 'Double' },
      { id: 2, source: 2, target: 3, bond_type: 'Single' },
      { id: 3, source: 3, target: 4, bond_type: 'Double' },
      { id: 4, source: 4, target: 5, bond_type: 'Single' },
      { id: 5, source: 5, target: 6, bond_type: 'Double' },
      { id: 6, source: 6, target: 1, bond_type: 'Single' },
      { id: 7, source: 1, target: 7, bond_type: 'Single' },
      { id: 8, source: 2, target: 8, bond_type: 'Single' },
      { id: 9, source: 8, target: 9, bond_type: 'Double' },
      { id: 10, source: 8, target: 10, bond_type: 'Single' },

      // 乙酸酐
      { id: 11, source: 11, target: 12, bond_type: 'Single' },
      { id: 12, source: 12, target: 13, bond_type: 'Double' },
      { id: 13, source: 12, target: 14, bond_type: 'Single' },
      { id: 14, source: 14, target: 15, bond_type: 'Single' },
      { id: 15, source: 15, target: 16, bond_type: 'Double' },
      { id: 16, source: 15, target: 17, bond_type: 'Single' },

      // 阿司匹林
      { id: 21, source: 21, target: 22, bond_type: 'Double' },
      { id: 22, source: 22, target: 23, bond_type: 'Single' },
      { id: 23, source: 23, target: 24, bond_type: 'Double' },
      { id: 24, source: 24, target: 25, bond_type: 'Single' },
      { id: 25, source: 25, target: 26, bond_type: 'Double' },
      { id: 26, source: 26, target: 21, bond_type: 'Single' },
      { id: 27, source: 21, target: 27, bond_type: 'Single' },
      { id: 28, source: 27, target: 28, bond_type: 'Single' },
      { id: 29, source: 28, target: 29, bond_type: 'Double' },
      { id: 30, source: 28, target: 30, bond_type: 'Single' },
      { id: 31, source: 22, target: 31, bond_type: 'Single' },
      { id: 32, source: 31, target: 32, bond_type: 'Double' },
      { id: 33, source: 31, target: 33, bond_type: 'Single' },

      // 乙酸
      { id: 41, source: 41, target: 42, bond_type: 'Single' },
      { id: 42, source: 42, target: 43, bond_type: 'Double' },
      { id: 43, source: 42, target: 44, bond_type: 'Single' },
    ],
    arrows: [
      { id: 1, arrow_type: 'resonance', start_pos: [435, 305], end_pos: [485, 305] },
    ],
    texts: [
      { id: 1, text: '+', pos: [225, 305], fontSize: 18, bold: true },
      { id: 2, text: '+', pos: [705, 305], fontSize: 18, bold: true },
      { id: 3, text: '浓 H₂SO₄, 85 °C', pos: [460, 280], fontSize: 10, bold: true, alignment: 'center' },
      { id: 4, text: '15 min (产率 92%)', pos: [460, 325], fontSize: 9, alignment: 'center', color: '#64748b' },
      { id: 5, text: '阿司匹林全合成路线 (Aspirin Total Synthesis)', pos: [460, 175], fontSize: 15, bold: true, alignment: 'center' },
      { id: 6, text: '水杨酸 (Salicylic Acid)', pos: [155, 410], fontSize: 10, alignment: 'center', color: '#475569' },
      { id: 7, text: '乙酸酐 (Acetic Anhydride)', pos: [340, 350], fontSize: 10, alignment: 'center', color: '#475569' },
      { id: 8, text: '乙酰水杨酸 / 阿司匹林', pos: [625, 410], fontSize: 10, alignment: 'center', bold: true, color: '#0369a1' },
      { id: 9, text: '乙酸副产物', pos: [785, 350], fontSize: 10, alignment: 'center', color: '#475569' },
    ],
  },
};

/**
 * 2. 青霉素 G (Penicillin G / Benzylpenicillin)
 * 经典天然抗生素，含稠合 β-内酰胺环与噻唑烷环的双环核心，及手性中心标注。
 */
export const SAMPLE_PENICILLIN_G: ChemicalSampleItem = {
  id: 'penicillin_g',
  commandId: 'file.sample_penicillin_g',
  name: '青霉素 G 复杂立体中心 (Penicillin G)',
  category: '医药天然产物',
  description: '经典抗生素青霉素 G 结构，含 β-内酰胺与噻唑烷稠合双环系统、苄基酰胺侧链及手性楔形键。',
  molecule: {
    atoms: [
      // 苄基 (Benzyl)
      { id: 1, element: 'C', pos: [160, 300], charge: 0 },
      { id: 2, element: 'C', pos: [195, 280], charge: 0 },
      { id: 3, element: 'C', pos: [230, 300], charge: 0 },
      { id: 4, element: 'C', pos: [230, 340], charge: 0 },
      { id: 5, element: 'C', pos: [195, 360], charge: 0 },
      { id: 6, element: 'C', pos: [160, 340], charge: 0 },
      { id: 7, element: 'C', pos: [265, 280], charge: 0 }, // 苄基亚甲基 -CH2-

      // 酰胺连接键
      { id: 8, element: 'C', pos: [300, 300], charge: 0 },
      { id: 9, element: 'O', pos: [300, 340], charge: 0 }, // =O
      { id: 10, element: 'N', pos: [335, 280], charge: 0 }, // -NH-

      // β-内酰胺环 (4-membered ring: C11-C12-N14-C15)
      { id: 11, element: 'C', pos: [370, 300], charge: 0 }, // C6 立体中心
      { id: 12, element: 'C', pos: [390, 335], charge: 0 }, // C7
      { id: 13, element: 'O', pos: [390, 375], charge: 0 }, // =O 内酰胺羰基
      { id: 14, element: 'N', pos: [415, 305], charge: 0 }, // N4 桥头氮
      { id: 15, element: 'C', pos: [395, 270], charge: 0 }, // C5 桥头碳

      // 噻唑烷环 (5-membered ring: C15-S16-C17-C18-N14)
      { id: 16, element: 'S', pos: [435, 250], charge: 0 }, // S1 硫原子
      { id: 17, element: 'C', pos: [465, 280], charge: 0 }, // C2 双甲基位
      { id: 18, element: 'C', pos: [450, 320], charge: 0 }, // C3 羧基位

      // C2 双甲基
      { id: 19, element: 'C', pos: [505, 265], charge: 0 },
      { id: 20, element: 'C', pos: [490, 310], charge: 0 },

      // C3 羧酸
      { id: 21, element: 'C', pos: [470, 360], charge: 0 },
      { id: 22, element: 'O', pos: [505, 375], charge: 0 }, // =O
      { id: 23, element: 'O', pos: [445, 390], charge: 0 }, // -OH
    ],
    bonds: [
      // 苄基芳环
      { id: 1, source: 1, target: 2, bond_type: 'Double' },
      { id: 2, source: 2, target: 3, bond_type: 'Single' },
      { id: 3, source: 3, target: 4, bond_type: 'Double' },
      { id: 4, source: 4, target: 5, bond_type: 'Single' },
      { id: 5, source: 5, target: 6, bond_type: 'Double' },
      { id: 6, source: 6, target: 1, bond_type: 'Single' },
      { id: 7, source: 3, target: 7, bond_type: 'Single' },

      // 侧链酰胺
      { id: 8, source: 7, target: 8, bond_type: 'Single' },
      { id: 9, source: 8, target: 9, bond_type: 'Double' },
      { id: 10, source: 8, target: 10, bond_type: 'Single' },
      { id: 11, source: 10, target: 11, bond_type: 'Wedge' }, // 手性楔形键

      // β-内酰胺环 (四元环)
      { id: 12, source: 11, target: 12, bond_type: 'Single' },
      { id: 13, source: 12, target: 13, bond_type: 'Double' },
      { id: 14, source: 12, target: 14, bond_type: 'Single' },
      { id: 15, source: 14, target: 15, bond_type: 'Single' },
      { id: 16, source: 15, target: 11, bond_type: 'Single' },

      // 噻唑烷环 (五元稠环)
      { id: 17, source: 15, target: 16, bond_type: 'Wedge' },
      { id: 18, source: 16, target: 17, bond_type: 'Single' },
      { id: 19, source: 17, target: 18, bond_type: 'Single' },
      { id: 20, source: 18, target: 14, bond_type: 'Single' },

      // 双甲基与羧酸侧链
      { id: 21, source: 17, target: 19, bond_type: 'Single' },
      { id: 22, source: 17, target: 20, bond_type: 'Single' },
      { id: 23, source: 18, target: 21, bond_type: 'Hash' }, // 假定下向羧基
      { id: 24, source: 21, target: 22, bond_type: 'Double' },
      { id: 25, source: 21, target: 23, bond_type: 'Single' },
    ],
    texts: [
      { id: 1, text: '青霉素 G (Penicillin G / Benzylpenicillin)', pos: [330, 200], fontSize: 14, bold: true, alignment: 'center' },
      { id: 2, text: 'β-内酰胺稠环核心', pos: [380, 420], fontSize: 10, color: '#0284c7', bold: true },
    ],
  },
};

/**
 * 3. 咖啡因 (Caffeine / 1,3,7-Trimethylxanthine)
 * 嘌呤生物碱，含稠合咪唑与二氢嘧啶二酮环。
 */
export const SAMPLE_CAFFEINE: ChemicalSampleItem = {
  id: 'caffeine',
  commandId: 'file.sample_caffeine',
  name: '咖啡因黄嘌呤生物碱 (Caffeine)',
  category: '天然生物碱',
  description: '1,3,7-三甲基黄嘌呤，广泛存在于咖啡豆与茶叶中的中枢神经兴奋剂。',
  molecule: {
    atoms: [
      { id: 1, element: 'N', pos: [360, 280], charge: 0 },  // N1
      { id: 2, element: 'C', pos: [395, 260], charge: 0 },  // C2
      { id: 3, element: 'O', pos: [395, 220], charge: 0 },  // =O at C2
      { id: 4, element: 'N', pos: [430, 280], charge: 0 },  // N3
      { id: 5, element: 'C', pos: [430, 320], charge: 0 },  // C4
      { id: 6, element: 'C', pos: [395, 340], charge: 0 },  // C5
      { id: 7, element: 'C', pos: [360, 320], charge: 0 },  // C6
      { id: 8, element: 'O', pos: [325, 340], charge: 0 },  // =O at C6
      { id: 9, element: 'N', pos: [465, 340], charge: 0 },  // N7
      { id: 10, element: 'C', pos: [450, 375], charge: 0 }, // C8
      { id: 11, element: 'N', pos: [410, 375], charge: 0 }, // N9

      // N-甲基
      { id: 12, element: 'C', pos: [325, 260], charge: 0 }, // 1-Me
      { id: 13, element: 'C', pos: [465, 260], charge: 0 }, // 3-Me
      { id: 14, element: 'C', pos: [505, 335], charge: 0 }, // 7-Me
    ],
    bonds: [
      // 六元嘧啶环
      { id: 1, source: 1, target: 2, bond_type: 'Single' },
      { id: 2, source: 2, target: 3, bond_type: 'Double' },
      { id: 3, source: 2, target: 4, bond_type: 'Single' },
      { id: 4, source: 4, target: 5, bond_type: 'Single' },
      { id: 5, source: 5, target: 6, bond_type: 'Double' },
      { id: 6, source: 6, target: 7, bond_type: 'Single' },
      { id: 7, source: 7, target: 8, bond_type: 'Double' },
      { id: 8, source: 7, target: 1, bond_type: 'Single' },

      // 五元咪唑稠环
      { id: 9, source: 5, target: 9, bond_type: 'Single' },
      { id: 10, source: 9, target: 10, bond_type: 'Single' },
      { id: 11, source: 10, target: 11, bond_type: 'Double' },
      { id: 12, source: 11, target: 6, bond_type: 'Single' },

      // 甲基
      { id: 13, source: 1, target: 12, bond_type: 'Single' },
      { id: 14, source: 4, target: 13, bond_type: 'Single' },
      { id: 15, source: 9, target: 14, bond_type: 'Single' },
    ],
    texts: [
      { id: 1, text: '咖啡因 (Caffeine / 1,3,7-Trimethylxanthine)', pos: [415, 180], fontSize: 13, bold: true, alignment: 'center' },
      { id: 2, text: '分子式: C₈H₁₀N₄O₂  |  MW: 194.19 g/mol', pos: [415, 420], fontSize: 10, color: '#64748b', alignment: 'center' },
    ],
  },
};

/**
 * 4. 胆固醇 (Cholesterol)
 * 经典四环环戊烷多氢菲母核 (A/B/C/D 环)，3-位羟基与 17-位异辛基侧链。
 */
export const SAMPLE_CHOLESTEROL: ChemicalSampleItem = {
  id: 'cholesterol',
  commandId: 'file.sample_cholesterol',
  name: '胆固醇类固醇骨架 (Cholesterol)',
  category: '甾体与生物脂质',
  description: '环戊烷多氢菲类固醇标准骨架，含 C5=C6 双键、3β-羟基与 C17 脂肪烃侧链。',
  molecule: {
    atoms: [
      // A 环 (六元环)
      { id: 1, element: 'C', pos: [220, 310], charge: 0 },
      { id: 2, element: 'C', pos: [185, 330], charge: 0 },
      { id: 3, element: 'C', pos: [185, 370], charge: 0 }, // 3-OH
      { id: 4, element: 'O', pos: [150, 390], charge: 0 }, // 3β-OH
      { id: 5, element: 'C', pos: [220, 390], charge: 0 },
      { id: 6, element: 'C', pos: [255, 370], charge: 0 }, // C5
      { id: 7, element: 'C', pos: [255, 330], charge: 0 }, // C10 角甲基位

      // B 环 (六元环，C5=C6)
      { id: 8, element: 'C', pos: [290, 390], charge: 0 }, // C6
      { id: 9, element: 'C', pos: [325, 370], charge: 0 }, // C7
      { id: 10, element: 'C', pos: [325, 330], charge: 0 }, // C8
      { id: 11, element: 'C', pos: [290, 310], charge: 0 }, // C9

      // C 环 (六元环)
      { id: 12, element: 'C', pos: [325, 270], charge: 0 }, // C11
      { id: 13, element: 'C', pos: [360, 250], charge: 0 }, // C12
      { id: 14, element: 'C', pos: [395, 270], charge: 0 }, // C13 角甲基位
      { id: 15, element: 'C', pos: [395, 310], charge: 0 }, // C14

      // D 环 (五元环)
      { id: 16, element: 'C', pos: [435, 300], charge: 0 }, // C15
      { id: 17, element: 'C', pos: [435, 260], charge: 0 }, // C16
      { id: 18, element: 'C', pos: [405, 235], charge: 0 }, // C17 侧链连接位

      // 角甲基 (C19 & C18)
      { id: 19, element: 'C', pos: [255, 290], charge: 0 }, // 10-Me
      { id: 20, element: 'C', pos: [395, 230], charge: 0 }, // 13-Me

      // C17 异辛基侧链
      { id: 21, element: 'C', pos: [435, 205], charge: 0 },
      { id: 22, element: 'C', pos: [415, 175], charge: 0 }, // 甲基
      { id: 23, element: 'C', pos: [475, 205], charge: 0 },
      { id: 24, element: 'C', pos: [505, 180], charge: 0 },
      { id: 25, element: 'C', pos: [545, 180], charge: 0 },
      { id: 26, element: 'C', pos: [575, 155], charge: 0 }, // 末端双甲基之一
      { id: 27, element: 'C', pos: [575, 205], charge: 0 }, // 末端双甲基之二
    ],
    bonds: [
      // A 环
      { id: 1, source: 1, target: 2, bond_type: 'Single' },
      { id: 2, source: 2, target: 3, bond_type: 'Single' },
      { id: 3, source: 3, target: 4, bond_type: 'Wedge' },
      { id: 4, source: 3, target: 5, bond_type: 'Single' },
      { id: 5, source: 5, target: 6, bond_type: 'Single' },
      { id: 6, source: 6, target: 7, bond_type: 'Single' },
      { id: 7, source: 7, target: 1, bond_type: 'Single' },

      // B 环
      { id: 8, source: 6, target: 8, bond_type: 'Double' }, // C5=C6
      { id: 9, source: 8, target: 9, bond_type: 'Single' },
      { id: 10, source: 9, target: 10, bond_type: 'Single' },
      { id: 11, source: 10, target: 11, bond_type: 'Single' },
      { id: 12, source: 11, target: 7, bond_type: 'Single' },

      // C 环
      { id: 13, source: 11, target: 12, bond_type: 'Single' },
      { id: 14, source: 12, target: 13, bond_type: 'Single' },
      { id: 15, source: 13, target: 14, bond_type: 'Single' },
      { id: 16, source: 14, target: 15, bond_type: 'Single' },
      { id: 17, source: 15, target: 10, bond_type: 'Single' },

      // D 环
      { id: 18, source: 15, target: 16, bond_type: 'Single' },
      { id: 19, source: 16, target: 17, bond_type: 'Single' },
      { id: 20, source: 17, target: 18, bond_type: 'Single' },
      { id: 21, source: 18, target: 14, bond_type: 'Single' },

      // 角甲基 (Wedge)
      { id: 22, source: 7, target: 19, bond_type: 'Wedge' },
      { id: 23, source: 14, target: 20, bond_type: 'Wedge' },

      // 侧链
      { id: 24, source: 18, target: 21, bond_type: 'Wedge' },
      { id: 25, source: 21, target: 22, bond_type: 'Single' },
      { id: 26, source: 21, target: 23, bond_type: 'Single' },
      { id: 27, source: 23, target: 24, bond_type: 'Single' },
      { id: 28, source: 24, target: 25, bond_type: 'Single' },
      { id: 29, source: 25, target: 26, bond_type: 'Single' },
      { id: 30, source: 25, target: 27, bond_type: 'Single' },
    ],
    texts: [
      { id: 1, text: '胆固醇 (Cholesterol / Cholest-5-en-3β-ol)', pos: [380, 120], fontSize: 13, bold: true, alignment: 'center' },
      { id: 2, text: '类固醇 ABCD 四环核心', pos: [300, 420], fontSize: 10, color: '#64748b' },
    ],
  },
};

/**
 * 5. 石墨烯晶格 (Graphene Hexagonal Sheet)
 * 二维蜂窝状芳香共轭晶格。
 */
export const SAMPLE_GRAPHENE: ChemicalSampleItem = {
  id: 'graphene_sheet',
  commandId: 'file.sample_graphene',
  name: '石墨烯六方晶格 (Graphene Sheet)',
  category: '材料与纳米结构',
  description: '单层 sp² 杂化碳原子六方蜂窝状晶格网络，高对称性芳香共轭大π键体系。',
  molecule: {
    atoms: [
      // Row 1
      { id: 1, element: 'C', pos: [250, 240], charge: 0 },
      { id: 2, element: 'C', pos: [285, 220], charge: 0 },
      { id: 3, element: 'C', pos: [320, 240], charge: 0 },
      { id: 4, element: 'C', pos: [355, 220], charge: 0 },
      { id: 5, element: 'C', pos: [390, 240], charge: 0 },
      { id: 6, element: 'C', pos: [425, 220], charge: 0 },

      // Row 2
      { id: 7, element: 'C', pos: [250, 280], charge: 0 },
      { id: 8, element: 'C', pos: [285, 300], charge: 0 },
      { id: 9, element: 'C', pos: [320, 280], charge: 0 },
      { id: 10, element: 'C', pos: [355, 300], charge: 0 },
      { id: 11, element: 'C', pos: [390, 280], charge: 0 },
      { id: 12, element: 'C', pos: [425, 300], charge: 0 },

      // Row 3
      { id: 13, element: 'C', pos: [250, 340], charge: 0 },
      { id: 14, element: 'C', pos: [285, 360], charge: 0 },
      { id: 15, element: 'C', pos: [320, 340], charge: 0 },
      { id: 16, element: 'C', pos: [355, 360], charge: 0 },
      { id: 17, element: 'C', pos: [390, 340], charge: 0 },
      { id: 18, element: 'C', pos: [425, 360], charge: 0 },

      // Row 4
      { id: 19, element: 'C', pos: [285, 400], charge: 0 },
      { id: 20, element: 'C', pos: [320, 420], charge: 0 },
      { id: 21, element: 'C', pos: [355, 400], charge: 0 },
      { id: 22, element: 'C', pos: [390, 420], charge: 0 },
    ],
    bonds: [
      // Ring 1 (Top left)
      { id: 1, source: 1, target: 2, bond_type: 'Double' },
      { id: 2, source: 2, target: 3, bond_type: 'Single' },
      { id: 3, source: 3, target: 9, bond_type: 'Double' },
      { id: 4, source: 9, target: 8, bond_type: 'Single' },
      { id: 5, source: 8, target: 7, bond_type: 'Double' },
      { id: 6, source: 7, target: 1, bond_type: 'Single' },

      // Ring 2 (Top middle)
      { id: 7, source: 3, target: 4, bond_type: 'Single' },
      { id: 8, source: 4, target: 5, bond_type: 'Double' },
      { id: 9, source: 5, target: 11, bond_type: 'Single' },
      { id: 10, source: 11, target: 10, bond_type: 'Double' },
      { id: 11, source: 10, target: 9, bond_type: 'Single' },

      // Ring 3 (Top right)
      { id: 12, source: 5, target: 6, bond_type: 'Single' },
      { id: 13, source: 6, target: 12, bond_type: 'Double' },
      { id: 14, source: 12, target: 11, bond_type: 'Single' },

      // Ring 4 (Bottom left)
      { id: 15, source: 7, target: 13, bond_type: 'Single' },
      { id: 16, source: 13, target: 14, bond_type: 'Double' },
      { id: 17, source: 14, target: 15, bond_type: 'Single' },
      { id: 18, source: 15, target: 9, bond_type: 'Single' },
      { id: 19, source: 8, target: 14, bond_type: 'Single' },

      // Ring 5 (Bottom middle)
      { id: 20, source: 10, target: 16, bond_type: 'Single' },
      { id: 21, source: 16, target: 17, bond_type: 'Double' },
      { id: 22, source: 17, target: 11, bond_type: 'Single' },
      { id: 23, source: 15, target: 16, bond_type: 'Double' },

      // Ring 6 (Bottom right)
      { id: 24, source: 12, target: 18, bond_type: 'Single' },
      { id: 25, source: 18, target: 17, bond_type: 'Single' },

      // Extended lower hexagonal row
      { id: 26, source: 14, target: 19, bond_type: 'Single' },
      { id: 27, source: 19, target: 20, bond_type: 'Double' },
      { id: 28, source: 20, target: 21, bond_type: 'Single' },
      { id: 29, source: 21, target: 16, bond_type: 'Single' },
      { id: 30, source: 21, target: 22, bond_type: 'Double' },
      { id: 31, source: 22, target: 18, bond_type: 'Single' },
    ],
    texts: [
      { id: 1, text: '石墨烯二维六方蜂窝晶格 (Graphene Honeycomb Lattice)', pos: [340, 180], fontSize: 13, bold: true, alignment: 'center' },
    ],
  },
};

/**
 * 6. D-吡喃葡萄糖 (α-D-Glucopyranose Haworth & Chair)
 * 经典糖化学哈沃斯环与椅式构象。
 */
export const SAMPLE_GLUCOSE: ChemicalSampleItem = {
  id: 'glucose_haworth',
  commandId: 'file.sample_glucose',
  name: 'D-吡喃葡萄糖哈沃斯环 (D-Glucopyranose)',
  category: '生物化学与糖化学',
  description: 'α-D-吡喃葡萄糖哈沃斯透视式，展现轴向与赤道向羟基取向与异头碳 C1 构型。',
  molecule: {
    atoms: [
      // 六元吡喃糖环
      { id: 1, element: 'C', pos: [350, 310], charge: 0 }, // C1
      { id: 2, element: 'C', pos: [315, 330], charge: 0 }, // C2
      { id: 3, element: 'C', pos: [280, 310], charge: 0 }, // C3
      { id: 4, element: 'C', pos: [280, 270], charge: 0 }, // C4
      { id: 5, element: 'C', pos: [315, 250], charge: 0 }, // C5
      { id: 6, element: 'O', pos: [350, 270], charge: 0 }, // O5 (环氧)

      // C1 异头碳 α-OH (向下)
      { id: 7, element: 'O', pos: [385, 330], charge: 0 },

      // C2 OH (向下)
      { id: 8, element: 'O', pos: [315, 370], charge: 0 },

      // C3 OH (向上)
      { id: 9, element: 'O', pos: [245, 330], charge: 0 },

      // C4 OH (向下)
      { id: 10, element: 'O', pos: [245, 250], charge: 0 },

      // C5 羟甲基 -CH2OH (向上)
      { id: 11, element: 'C', pos: [315, 210], charge: 0 },
      { id: 12, element: 'O', pos: [350, 190], charge: 0 },
    ],
    bonds: [
      // 吡喃糖环
      { id: 1, source: 1, target: 2, bond_type: 'Wedge' }, // 前缘加粗
      { id: 2, source: 2, target: 3, bond_type: 'Wedge' },
      { id: 3, source: 3, target: 4, bond_type: 'Single' },
      { id: 4, source: 4, target: 5, bond_type: 'Single' },
      { id: 5, source: 5, target: 6, bond_type: 'Single' },
      { id: 6, source: 6, target: 1, bond_type: 'Single' },

      // 各碳位羟基
      { id: 7, source: 1, target: 7, bond_type: 'Single' },  // C1 α-OH
      { id: 8, source: 2, target: 8, bond_type: 'Single' },  // C2 OH
      { id: 9, source: 3, target: 9, bond_type: 'Single' },  // C3 OH
      { id: 10, source: 4, target: 10, bond_type: 'Single' },// C4 OH
      { id: 11, source: 5, target: 11, bond_type: 'Single' },// C5 -CH2-
      { id: 12, source: 11, target: 12, bond_type: 'Single' },// -OH
    ],
    texts: [
      { id: 1, text: 'α-D-吡喃葡萄糖哈沃斯透视式 (Haworth Projection)', pos: [315, 150], fontSize: 13, bold: true, alignment: 'center' },
    ],
  },
};

/**
 * 7. 奎宁 (Quinine Alkaloid)
 * 经典抗疟天然生物碱，含 6-甲氧基喹啉与奎宁环桥环胺。
 */
export const SAMPLE_QUININE: ChemicalSampleItem = {
  id: 'quinine',
  commandId: 'file.sample_quinine',
  name: '奎宁抗疟天然产物 (Quinine)',
  category: '天然产物全合成',
  description: '著名抗疟疾天然生物碱，含甲氧基喹啉环、桥头双环奎宁环体系及手性仲醇桥。',
  molecule: {
    atoms: [
      // 喹啉 (Quinoline)
      { id: 1, element: 'C', pos: [220, 260], charge: 0 },
      { id: 2, element: 'C', pos: [255, 240], charge: 0 },
      { id: 3, element: 'N', pos: [290, 260], charge: 0 }, // 吡啶环 N
      { id: 4, element: 'C', pos: [290, 300], charge: 0 }, // 4-位 (连接手性桥)
      { id: 5, element: 'C', pos: [255, 320], charge: 0 },
      { id: 6, element: 'C', pos: [220, 300], charge: 0 },

      // 苯环稠环部分
      { id: 7, element: 'C', pos: [185, 320], charge: 0 },
      { id: 8, element: 'C', pos: [150, 300], charge: 0 }, // 6-位 (甲氧基)
      { id: 9, element: 'C', pos: [150, 260], charge: 0 },
      { id: 10, element: 'C', pos: [185, 240], charge: 0 },

      // 6-甲氧基
      { id: 11, element: 'O', pos: [115, 320], charge: 0 },
      { id: 12, element: 'C', pos: [80, 300], charge: 0 }, // -CH3

      // 4-位手性羟基桥 -CH(OH)-
      { id: 13, element: 'C', pos: [330, 320], charge: 0 }, // 手性碳
      { id: 14, element: 'O', pos: [330, 360], charge: 0 }, // -OH

      // 奎宁环体系 (Quinuclidine)
      { id: 15, element: 'C', pos: [370, 300], charge: 0 },
      { id: 16, element: 'N', pos: [410, 320], charge: 0 }, // 桥头叔胺
      { id: 17, element: 'C', pos: [410, 280], charge: 0 },
      { id: 18, element: 'C', pos: [370, 260], charge: 0 },
      { id: 19, element: 'C', pos: [445, 300], charge: 0 }, // 乙烯基位
      { id: 20, element: 'C', pos: [480, 280], charge: 0 }, // -CH=
      { id: 21, element: 'C', pos: [515, 300], charge: 0 }, // =CH2
    ],
    bonds: [
      // 喹啉吡啶环
      { id: 1, source: 1, target: 2, bond_type: 'Single' },
      { id: 2, source: 2, target: 3, bond_type: 'Double' },
      { id: 3, source: 3, target: 4, bond_type: 'Single' },
      { id: 4, source: 4, target: 5, bond_type: 'Double' },
      { id: 5, source: 5, target: 6, bond_type: 'Single' },
      { id: 6, source: 6, target: 1, bond_type: 'Double' },

      // 稠合苯环
      { id: 7, source: 6, target: 7, bond_type: 'Single' },
      { id: 8, source: 7, target: 8, bond_type: 'Double' },
      { id: 9, source: 8, target: 9, bond_type: 'Single' },
      { id: 10, source: 9, target: 10, bond_type: 'Double' },
      { id: 11, source: 10, target: 1, bond_type: 'Single' },

      // 甲氧基
      { id: 12, source: 8, target: 11, bond_type: 'Single' },
      { id: 13, source: 11, target: 12, bond_type: 'Single' },

      // 手性醇桥
      { id: 14, source: 4, target: 13, bond_type: 'Single' },
      { id: 15, source: 13, target: 14, bond_type: 'Hash' },
      { id: 16, source: 13, target: 15, bond_type: 'Single' },

      // 奎宁双环
      { id: 17, source: 15, target: 16, bond_type: 'Single' },
      { id: 18, source: 16, target: 17, bond_type: 'Single' },
      { id: 19, source: 17, target: 18, bond_type: 'Single' },
      { id: 20, source: 18, target: 15, bond_type: 'Single' },

      // 乙烯基侧链
      { id: 21, source: 16, target: 19, bond_type: 'Single' },
      { id: 22, source: 19, target: 20, bond_type: 'Single' },
      { id: 23, source: 20, target: 21, bond_type: 'Double' },
    ],
    texts: [
      { id: 1, text: '奎宁 (Quinine Alkaloid)', pos: [300, 190], fontSize: 13, bold: true, alignment: 'center' },
    ],
  },
};

/**
 * 8. 紫杉醇 (Paclitaxel / Taxol)
 * 复杂多环多手性中心抗癌天然产物。
 */
export const SAMPLE_PACLITAXEL: ChemicalSampleItem = {
  id: 'paclitaxel',
  commandId: 'file.sample_paclitaxel',
  name: '紫杉醇立体结构 (Paclitaxel / Taxol)',
  category: '抗癌天然产物',
  description: '红豆杉提取抗癌明星药物，含稠合紫杉烷三环核心、氧杂四元环与手性异丝氨酸苯甲酰基侧链。',
  molecule: {
    atoms: [
      // 侧链苯甲酰胺苯基异丝氨酸酯
      { id: 1, element: 'C', pos: [140, 260], charge: 0 },
      { id: 2, element: 'C', pos: [175, 240], charge: 0 },
      { id: 3, element: 'C', pos: [210, 260], charge: 0 },
      { id: 4, element: 'C', pos: [210, 300], charge: 0 },
      { id: 5, element: 'C', pos: [175, 320], charge: 0 },
      { id: 6, element: 'C', pos: [140, 300], charge: 0 },
      { id: 7, element: 'C', pos: [245, 240], charge: 0 }, // C3'
      { id: 8, element: 'N', pos: [245, 200], charge: 0 }, // -NH-
      { id: 9, element: 'C', pos: [215, 180], charge: 0 }, // -C(=O)Ph
      { id: 10, element: 'O', pos: [180, 180], charge: 0 },// =O
      { id: 11, element: 'C', pos: [280, 260], charge: 0 },// C2'
      { id: 12, element: 'O', pos: [280, 300], charge: 0 },// 2'-OH
      { id: 13, element: 'C', pos: [315, 240], charge: 0 },// C1' (C=O)
      { id: 14, element: 'O', pos: [315, 200], charge: 0 },// =O
      { id: 15, element: 'O', pos: [350, 260], charge: 0 },// 酯键氧连接位 C13

      // 紫杉烷核 (A/B/C 环简化展开)
      { id: 16, element: 'C', pos: [385, 240], charge: 0 }, // C13
      { id: 17, element: 'C', pos: [420, 260], charge: 0 },
      { id: 18, element: 'C', pos: [455, 240], charge: 0 },
      { id: 19, element: 'C', pos: [490, 260], charge: 0 },
      { id: 20, element: 'C', pos: [490, 300], charge: 0 },
      { id: 21, element: 'C', pos: [455, 320], charge: 0 },
      { id: 22, element: 'C', pos: [420, 300], charge: 0 }, // C1
      { id: 23, element: 'O', pos: [420, 340], charge: 0 }, // 1-OH
      { id: 24, element: 'C', pos: [385, 280], charge: 0 }, // C2-OBz
      { id: 25, element: 'O', pos: [350, 300], charge: 0 },

      // 氧杂丁烷四元环 (Oxetane)
      { id: 26, element: 'C', pos: [455, 360], charge: 0 },
      { id: 27, element: 'O', pos: [485, 340], charge: 0 },
    ],
    bonds: [
      // 侧链苯环
      { id: 1, source: 1, target: 2, bond_type: 'Double' },
      { id: 2, source: 2, target: 3, bond_type: 'Single' },
      { id: 3, source: 3, target: 4, bond_type: 'Double' },
      { id: 4, source: 4, target: 5, bond_type: 'Single' },
      { id: 5, source: 5, target: 6, bond_type: 'Double' },
      { id: 6, source: 6, target: 1, bond_type: 'Single' },
      { id: 7, source: 3, target: 7, bond_type: 'Single' },

      // 侧链酰胺与手性醇
      { id: 8, source: 7, target: 8, bond_type: 'Wedge' },
      { id: 9, source: 8, target: 9, bond_type: 'Single' },
      { id: 10, source: 9, target: 10, bond_type: 'Double' },
      { id: 11, source: 7, target: 11, bond_type: 'Single' },
      { id: 12, source: 11, target: 12, bond_type: 'Wedge' },
      { id: 13, source: 11, target: 13, bond_type: 'Single' },
      { id: 14, source: 13, target: 14, bond_type: 'Double' },
      { id: 15, source: 13, target: 15, bond_type: 'Single' },

      // 连接紫杉烷母核
      { id: 16, source: 15, target: 16, bond_type: 'Wedge' },
      { id: 17, source: 16, target: 17, bond_type: 'Single' },
      { id: 18, source: 17, target: 18, bond_type: 'Double' },
      { id: 19, source: 18, target: 19, bond_type: 'Single' },
      { id: 20, source: 19, target: 20, bond_type: 'Single' },
      { id: 21, source: 20, target: 21, bond_type: 'Single' },
      { id: 22, source: 21, target: 22, bond_type: 'Single' },
      { id: 23, source: 22, target: 23, bond_type: 'Wedge' },
      { id: 24, source: 22, target: 24, bond_type: 'Single' },
      { id: 25, source: 24, target: 25, bond_type: 'Single' },
      { id: 26, source: 24, target: 16, bond_type: 'Single' },

      // 四元氧杂环
      { id: 27, source: 21, target: 26, bond_type: 'Single' },
      { id: 28, source: 26, target: 27, bond_type: 'Single' },
      { id: 29, source: 27, target: 20, bond_type: 'Single' },
    ],
    texts: [
      { id: 1, text: '紫杉醇 (Paclitaxel / Taxol)', pos: [330, 130], fontSize: 13, bold: true, alignment: 'center' },
      { id: 2, text: '分子式: C₄₇H₅₁NO₁₄  |  MW: 853.91 g/mol', pos: [330, 410], fontSize: 10, color: '#64748b', alignment: 'center' },
    ],
  },
};

export const ALL_CHEMICAL_SAMPLES: ChemicalSampleItem[] = [
  SAMPLE_ASPIRIN_SYNTHESIS,
  SAMPLE_PENICILLIN_G,
  SAMPLE_PACLITAXEL,
  SAMPLE_CAFFEINE,
  SAMPLE_CHOLESTEROL,
  SAMPLE_GRAPHENE,
  SAMPLE_GLUCOSE,
  SAMPLE_QUININE,
];

export function getChemicalSampleById(id: string): ChemicalSampleItem | undefined {
  return ALL_CHEMICAL_SAMPLES.find(
    s => s.id === id || s.commandId === id || s.commandId === `file.${id}`
  );
}
