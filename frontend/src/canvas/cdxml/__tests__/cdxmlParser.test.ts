import { describe, it, expect } from 'vitest';
import type { Molecule } from '../../../types/chem';
import {
  parseCdxmlDocument,
  buildMoleculeFromCdxml,
} from '../cdxmlParser';
import {
  renderCdxmlDocumentToCanvas,
  MolTopology,
  clipLineToRect,
  getAtomBBox,
} from '../cdxmlRenderer';

const SAMPLE_CDXML = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE CDXML SYSTEM "http://www.cambridgesoft.com/xml/cs_cdxml.dtd" >
<CDXML
  BondLength="30"
  LineWidth="1"
  BoldWidth="2"
  BondSpacing="18"
  MarginWidth="2"
>
<colortable>
  <color r="1" g="1" b="1"/>
  <color r="0" g="0" b="0"/>
  <color r="0.8" g="0.1" b="0.1"/>
  <color r="0.1" g="0.3" b="0.9"/>
</colortable>
<fonttable>
  <font id="0" charset="utf-8" name="Arial"/>
  <font id="1" charset="utf-8" name="Times New Roman"/>
</fonttable>
<page
  id="1"
  BoundingBox="0 0 540 720"
  HeaderPosition="36"
  FooterPosition="36"
  PrintMargins="36 36 36 36"
  WidthPages="1"
  HeightPages="1"
>
  <fragment id="2">
    <n id="10" p="100 150" Element="6">
      <t>
        <s font="0" size="10" color="1">CH</s>
        <s font="0" size="8" color="1" face="32">3</s>
      </t>
    </n>
    <n id="11" p="140 150" Element="8" Charge="-1">
      <t>
        <s font="0" size="10" color="2">O</s>
      </t>
    </n>
    <n id="12" p="180 150" Element="7" Charge="1">
      <t>
        <s font="0" size="10" color="3">NH</s>
        <s font="0" size="8" color="3" face="32">2</s>
      </t>
    </n>
    <b id="20" B="10" E="11" Order="1" Display="WedgeBegin" />
    <b id="21" B="11" E="12" Order="2" Display="Solid" DoublePosition="Right" />
  </fragment>
  <graphic id="30" GraphicType="Line" ArrowType="FullHead" HeadSize="10" BoundingBox="200 150 260 150" />
  <graphic id="31" GraphicType="Bracket" BracketType="Square" BracketUsage="Plus" BoundingBox="80 120 220 180" />
  <graphic id="32" GraphicType="Oval" BoundingBox="280 130 320 170" />
  <graphic id="33" GraphicType="Rectangle" BoundingBox="340 130 380 170" />
  <graphic id="34" GraphicType="Bracket" BracketType="Square" BoundingBox="100 200 100 280" LipSize="60" />
  <graphic id="35" GraphicType="Line" ArrowType="Curved" BoundingBox="200 200 260 260" Center="230 230" AngularSize="90" />
  <curve id="40" Points="100 200 120 220 160 220 180 200" Closed="no" />
  <t id="50" p="200 100">
    <s font="1" size="14" color="1" face="1">Reaction Scheme 1</s>
  </t>
</page>
</CDXML>`;

describe('CDXML Faithful Parser & AST Pipeline', () => {
  it('should parse CDXML document headers, settings, color and font tables', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    expect(doc).toBeDefined();
    expect(doc.settings.bondLength).toBe(30);
    expect(doc.settings.lineWidth).toBe(1);
    expect(doc.settings.boldWidth).toBe(2);

    expect(doc.colorTable.length).toBeGreaterThanOrEqual(4);
    expect(doc.fontTable.size).toBeGreaterThanOrEqual(2);
    expect(doc.fontTable.get('0')).toBe('Arial');

    expect(doc.page.bounds).toEqual([0, 0, 540, 720]);
    expect(doc.page.printMargins).toEqual([36, 36, 36, 36]);
  });

  it('should parse nodes with multi-span formatted text labels and charge', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    expect(doc.atoms).toHaveLength(3);

    const atom10 = doc.atoms.find((a) => a.id === 10);
    expect(atom10).toBeDefined();
    expect(atom10?.pos).toEqual([100, 150]);
    expect(atom10?.element).toBe('C');
    expect(atom10?.formattedSpans).toHaveLength(2);
    expect(atom10?.formattedSpans[0].text).toBe('CH');
    expect(atom10?.formattedSpans[1].text).toBe('3');
    expect(atom10?.formattedSpans[1].isSubscript).toBe(true);

    const atom11 = doc.atoms.find((a) => a.id === 11);
    expect(atom11?.element).toBe('O');
    expect(atom11?.charge).toBe(-1);

    const atom12 = doc.atoms.find((a) => a.id === 12);
    expect(atom12?.element).toBe('N');
    expect(atom12?.charge).toBe(1);
  });

  it('should parse bonds with orders, display kinds and double positions', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    expect(doc.bonds).toHaveLength(2);

    const bond20 = doc.bonds.find((b) => b.id === 20);
    expect(bond20).toBeDefined();
    expect(bond20?.order).toBe(1);
    expect(bond20?.bondType).toBe('Wedge');

    const bond21 = doc.bonds.find((b) => b.id === 21);
    expect(bond21).toBeDefined();
    expect(bond21?.order).toBe(2);
    expect(bond21?.doublePosition).toBe('Right');
  });

  it('should parse graphics (arrows, brackets, ovals, rectangles, curves, texts)', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    expect(doc.graphics.length).toBeGreaterThanOrEqual(5);

    const arrow = doc.graphics.find((g) => g.type === 'arrow');
    expect(arrow).toBeDefined();

    const bracket = doc.graphics.find((g) => g.type === 'bracket');
    expect(bracket).toBeDefined();

    const curve = doc.graphics.find((g) => g.type === 'curve');
    expect(curve).toBeDefined();

    const text = doc.graphics.find((g) => g.type === 'textBox');
    expect(text).toBeDefined();
    if (text && text.type === 'textBox') {
      expect(text.spans[0].text).toBe('Reaction Scheme 1');
      expect(text.spans[0].isBold).toBe(true);
    }
  });

  it('should convert CdxmlDocument into interactive ChemDraw Molecule structure', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    const mol = buildMoleculeFromCdxml(doc);

    expect(mol.atoms).toHaveLength(3);
    expect(mol.bonds).toHaveLength(2);
    expect(mol.arrows?.length).toBeGreaterThanOrEqual(1);
    expect(mol.brackets?.length).toBeGreaterThanOrEqual(1);
    expect(mol.shapes?.length).toBeGreaterThanOrEqual(2);
    expect(mol.texts?.length).toBeGreaterThanOrEqual(1);

    const wedgeBond = mol.bonds.find((b) => b.id === 20);
    expect(wedgeBond?.bond_type).toBe('Wedge');
    const doubleBond = mol.bonds.find((b) => b.id === 21);
    expect(doubleBond?.bond_type).toBe('Double');
  });

  it('should render CDXML document onto canvas context without error', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);

    const mockCtx = {
      save: () => {},
      restore: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      fill: () => {},
      arc: () => {},
      ellipse: () => {},
      bezierCurveTo: () => {},
      quadraticCurveTo: () => {},
      fillRect: () => {},
      strokeRect: () => {},
      fillText: () => {},
      measureText: (text: string) => ({ width: text.length * 8 }),
      setLineDash: () => {},
      translate: () => {},
      scale: () => {},
      rotate: () => {},
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      font: '',
      lineCap: '',
      lineJoin: '',
      shadowColor: '',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      textAlign: '',
      textBaseline: '',
    } as unknown as CanvasRenderingContext2D;

    expect(() => {
      renderCdxmlDocumentToCanvas(mockCtx, {
        doc,
        showGrid: true,
        zoom: 1.0,
      });
    }).not.toThrow();
  });

  it('should parse real-world official ChemDraw attributes and tags without error', () => {
    const realWorldXml = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE CDXML SYSTEM "https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd" >
<CDXML
 CreationProgram="ChemDraw 25.0.0.5583"
 Name="Condensation.cdxml"
 BoundingBox="6.50 12.50 532.84 534.92"
 LabelFont="0"
 LabelSize="10"
 LineWidth="0.60"
 BoldWidth="2"
 BondLength="14.40"
 BondSpacing="18"
>
<colortable>
 <color r="1" g="1" b="1"/>
 <color r="0" g="0" b="0"/>
 <color r="1" g="0" b="0"/>
</colortable>
<fonttable>
 <font id="0" charset="utf-8" name="Arial"/>
</fonttable>
<page id="1" BoundingBox="0 0 540 720" PrintMargins="36 36 36 36">
 <fragment id="100">
  <n id="101" p="200.5 300.2" Element="6" />
  <n id="102" p="212.9 307.4" Element="8" />
  <b id="103" B="101" E="102" Order="2" Display="Solid" DoublePosition="Right" />
 </fragment>
</page>
</CDXML>`;
    const doc = parseCdxmlDocument(realWorldXml);
    expect(doc.atoms).toHaveLength(2);
    expect(doc.bonds).toHaveLength(1);
    expect(doc.bonds[0].order).toBe(2);
    expect(doc.bonds[0].doublePosition).toBe('Right');
    expect(doc.page.width).toBe(540);
    const mol = buildMoleculeFromCdxml(doc);
    expect(mol.atoms).toHaveLength(2);
    expect(mol.bonds).toHaveLength(1);
  });

  it('should parse single-sided directed brackets and scale lip size', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    const singleBracket = doc.graphics.find((g) => g.id === 34 && g.type === 'bracket');
    expect(singleBracket).toBeDefined();
    if (singleBracket && singleBracket.type === 'bracket') {
      expect(singleBracket.singleSided).toBe(true);
      expect(singleBracket.lipSize).toBeCloseTo(14.4); // 60 * 0.24
    }
  });

  it('should parse curved arrows with center and angular size', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    const curvedArrow = doc.graphics.find((g) => g.id === 35 && g.type === 'arrow');
    expect(curvedArrow).toBeDefined();
    if (curvedArrow && curvedArrow.type === 'arrow') {
      expect(curvedArrow.arrowType).toBe('Curved');
      expect(curvedArrow.center).toEqual([230, 230]);
      expect(curvedArrow.angularSize).toBe(90);
    }
  });

  it('should sync molecule override deletions and updates during canvas rendering', () => {
    const doc = parseCdxmlDocument(SAMPLE_CDXML);
    expect(doc.atoms).toHaveLength(3);

    const mockCtx = {
      save: () => {},
      restore: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
      fill: () => {},
      arc: () => {},
      ellipse: () => {},
      bezierCurveTo: () => {},
      quadraticCurveTo: () => {},
      fillRect: () => {},
      strokeRect: () => {},
      fillText: () => {},
      measureText: (text: string) => ({ width: text.length * 8 }),
      setLineDash: () => {},
      translate: () => {},
      scale: () => {},
      rotate: () => {},
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      font: '',
      lineCap: '',
      lineJoin: '',
      shadowColor: '',
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      textAlign: '',
      textBaseline: '',
    } as unknown as CanvasRenderingContext2D;

    // Simulate deleting atom with id 12
    const moleculeOverride: Molecule = {
      atoms: [
        { id: 10, element: 'C', pos: [100, 150], charge: 0 },
        { id: 11, element: 'O', pos: [140, 150], charge: -1 },
      ],
      bonds: [
        { id: 20, source: 10, target: 11, bond_type: 'Single' },
      ],
    };

    expect(() => {
      renderCdxmlDocumentToCanvas(mockCtx, {
        doc,
        showGrid: false,
        zoom: 1.0,
        moleculeOverride,
      });
    }).not.toThrow();
  });

  it('should swap endpoints for WedgeEnd and HashEnd to anchor chiral vertex at source', () => {
    const stereoXml = `<?xml version="1.0" encoding="UTF-8" ?>
<CDXML>
<page id="1" BoundingBox="0 0 540 720">
  <fragment id="2">
    <n id="1" p="100 100" Element="6" />
    <n id="2" p="130 100" Element="6" />
    <b id="3" B="1" E="2" Display="WedgeEnd" />
    <b id="4" B="1" E="2" Display="HashEnd" />
    <b id="5" B="1" E="2" Display="WedgeBegin" />
  </fragment>
</page>
</CDXML>`;
    const doc = parseCdxmlDocument(stereoXml);
    // WedgeEnd: CDXML declared B=1 E=2, but wide end is at E, so source & target swapped: source=2, target=1
    const b3 = doc.bonds.find((b) => b.id === 3);
    expect(b3?.bondType).toBe('Wedge');
    expect(b3?.source).toBe(2);
    expect(b3?.target).toBe(1);

    // HashEnd: swapped so chiral vertex at source
    const b4 = doc.bonds.find((b) => b.id === 4);
    expect(b4?.bondType).toBe('Hash');
    expect(b4?.source).toBe(2);
    expect(b4?.target).toBe(1);

    // WedgeBegin: not swapped: source=1, target=2
    const b5 = doc.bonds.find((b) => b.id === 5);
    expect(b5?.bondType).toBe('Wedge');
    expect(b5?.source).toBe(1);
    expect(b5?.target).toBe(2);
  });

  it('should parse BondSpacingAbs and BondSpacing percentage into doubleSpacing', () => {
    const spacingXml = `<?xml version="1.0" encoding="UTF-8" ?>
<CDXML BondLength="30">
<page id="1" BoundingBox="0 0 540 720">
  <fragment id="2">
    <n id="1" p="100 100" Element="6" />
    <n id="2" p="130 100" Element="6" />
    <b id="3" B="1" E="2" Order="2" BondSpacingAbs="4.5" />
    <b id="4" B="1" E="2" Order="2" BondSpacing="20" />
  </fragment>
</page>
</CDXML>`;
    const doc = parseCdxmlDocument(spacingXml);
    const b3 = doc.bonds.find((b) => b.id === 3);
    expect(b3?.doubleSpacing).toBe(4.5);

    const b4 = doc.bonds.find((b) => b.id === 4);
    // 30 * (20 / 100) = 6.0
    expect(b4?.doubleSpacing).toBe(6.0);
  });

  it('should parse official ChemDraw sample file Boc.cdxml successfully', () => {
    const bocCdxml = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE CDXML SYSTEM "https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd" >
<CDXML
 CreationProgram="ChemDraw 12.0d717"
 Name="Boc.cdxml"
 BoundingBox="228.18 308.51 311.81 411.49"
 LineWidth="1"
 BoldWidth="4"
 BondLength="30"
 BondSpacing="12"
 PrintMargins="36 36 36 36"
><colortable>
<color r="1" g="1" b="1"/>
<color r="0" g="0" b="0"/>
</colortable><fonttable>
<font id="3" charset="iso-8859-1" name="Arial"/>
<font id="4" charset="iso-8859-1" name="Times New Roman"/>
</fonttable><page
 id="299"
 BoundingBox="0 0 540 720"
 PrintMargins="36 36 36 36"
><fragment id="278" BoundingBox="228.18 308.51 311.81 411.49">
<n id="275" p="283.46 365.21" Element="8"><t p="279.56 368.89"><s font="3" size="10">O</s></t></n>
<n id="277" p="283.46 336.86" Element="6" />
<n id="279" p="283.46 308.51" Element="6" />
<n id="281" p="255.11 336.86" Element="6" />
<n id="283" p="311.81 336.86" Element="6" />
<n id="285" p="258.91 379.36" Element="6" />
<n id="287" p="258.91 407.71" Element="8"><t p="255.01 411.39"><s font="3" size="10">O</s></t></n>
<n id="295" p="232.93 364.36" Element="6" NodeType="ExternalConnectionPoint" />
<b id="289" B="275" E="277" />
<b id="290" B="277" E="279" />
<b id="291" B="277" E="281" />
<b id="292" B="277" E="283" />
<b id="293" B="285" E="287" Order="2" />
<b id="294" B="275" E="285" />
<b id="297" B="285" E="295" />
</fragment></page></CDXML>`;
    const doc = parseCdxmlDocument(bocCdxml);
    expect(doc.atoms.length).toBe(8);
    expect(doc.bonds.length).toBe(7);
    const mol = buildMoleculeFromCdxml(doc);
    expect(mol.atoms.length).toBe(doc.atoms.length);
    expect(mol.bonds.length).toBe(doc.bonds.length);
  });

  it('should detect ring centroid and place double bonds inward using MolTopology', () => {
    // Regular hexagon centered at (100, 100) with radius 20
    const ringAtoms = [
      { id: 1, pos: [120, 100] as [number, number], hasLabel: false, element: 'C' },
      { id: 2, pos: [110, 117.32] as [number, number], hasLabel: false, element: 'C' },
      { id: 3, pos: [90, 117.32] as [number, number], hasLabel: false, element: 'C' },
      { id: 4, pos: [80, 100] as [number, number], hasLabel: false, element: 'C' },
      { id: 5, pos: [90, 82.68] as [number, number], hasLabel: false, element: 'C' },
      { id: 6, pos: [110, 82.68] as [number, number], hasLabel: false, element: 'C' },
    ];
    const ringBonds = [
      { id: 10, source: 1, target: 2 },
      { id: 11, source: 2, target: 3 },
      { id: 12, source: 3, target: 4 },
      { id: 13, source: 4, target: 5 },
      { id: 14, source: 5, target: 6 },
      { id: 15, source: 6, target: 1 },
    ];

    const topo = new MolTopology(ringAtoms, ringBonds);
    expect(topo.degree(1)).toBe(2);

    const centroid = topo.smallestRingCentroid(1, 2);
    expect(centroid).not.toBeNull();
    if (centroid) {
      expect(Math.round(centroid[0])).toBe(100);
      expect(Math.round(centroid[1])).toBe(100);
    }

    const layout = topo.computeDoubleBondLayout(
      ringBonds[0],
      ringAtoms[0],
      ringAtoms[1],
      120, 100,
      110, 117.32
    );
    expect(layout.type).toBe('Offset');
    if (layout.type === 'Offset') {
      expect(layout.trimSrc).toBe(true);
      expect(layout.trimTgt).toBe(true);
      // The offset must point toward (100, 100)
      const dx = 110 - 120;
      const dy = 117.32 - 100;
      const len = Math.hypot(dx, dy);
      const perpX = -dy / len;
      const perpY = dx / len;
      const offsetDirX = perpX * layout.sign;
      const offsetDirY = perpY * layout.sign;
      const midX = (120 + 110) * 0.5;
      const midY = (100 + 117.32) * 0.5;
      // Dot product of offset direction and (centroid - mid) must be positive (inward)
      const dot = offsetDirX * (100 - midX) + offsetDirY * (100 - midY);
      expect(dot).toBeGreaterThan(0);
    }
  });

  it('should clip bond line accurately using Liang-Barsky against atom bounding box', () => {
    // Box [100, 100, 120, 120]
    // Line starting inside at (110, 110) going right to (150, 110)
    const [cx, cy] = clipLineToRect(110, 110, 150, 110, 100, 100, 120, 120);
    expect(cx).toBe(120);
    expect(cy).toBe(110);

    // Line starting outside at (50, 110) going right to inside (110, 110)
    const [cx2, cy2] = clipLineToRect(50, 110, 110, 110, 100, 100, 120, 120);
    expect(cx2).toBe(100);
    expect(cy2).toBe(110);
  });
});
