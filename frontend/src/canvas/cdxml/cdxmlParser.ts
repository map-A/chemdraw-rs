/**
 * CDXML Document Parser (aligned 1:1 with GPUI's chemdraw_bridge::cdxml)
 */

import type {
  CdxmlDocument,
  CdxmlPage,
  CdxmlStyle,
  CdxmlSettings,
  CdxmlAtom,
  CdxmlBond,
  CdxmlBondType,
  CdxmlTextSpan,
  GraphicKind,
  ArrowType,
  BracketType,
} from './cdxmlTypes';
import type {
  Molecule,
  Atom,
  Bond,
  BondType,
  ElementSymbol,
  ReactionArrow,
  DrawingBracket,
  DrawingShape,
  TextAnnotation,
} from '../../types/chem';

const ATOMIC_NUMBER_TO_SYMBOL: Record<number, string> = {
  1: 'H', 2: 'He', 3: 'Li', 4: 'Be', 5: 'B', 6: 'C', 7: 'N', 8: 'O', 9: 'F', 10: 'Ne',
  11: 'Na', 12: 'Mg', 13: 'Al', 14: 'Si', 15: 'P', 16: 'S', 17: 'Cl', 18: 'Ar',
  19: 'K', 20: 'Ca', 21: 'Sc', 22: 'Ti', 23: 'V', 24: 'Cr', 25: 'Mn', 26: 'Fe', 27: 'Co',
  28: 'Ni', 29: 'Cu', 30: 'Zn', 31: 'Ga', 32: 'Ge', 33: 'As', 34: 'Se', 35: 'Br', 36: 'Kr',
  37: 'Rb', 38: 'Sr', 47: 'Ag', 53: 'I', 79: 'Au', 80: 'Hg', 82: 'Pb',
};

function genericRgbToSrgb(r: number, g: number, b: number): [number, number, number] {
  const vr = Math.pow(Math.min(1, Math.max(0, r)), 1.80078125);
  const vg = Math.pow(Math.min(1, Math.max(0, g)), 1.80078125);
  const vb = Math.pow(Math.min(1, Math.max(0, b)), 1.80078125);

  const lr = Math.min(1, Math.max(0, 1.025261 * vr - 0.026562 * vg + 0.001301 * vb));
  const lg = Math.min(1, Math.max(0, 0.019364 * vr + 0.948043 * vg + 0.032593 * vb));
  const lb = Math.min(1, Math.max(0, -0.001779 * vr - 0.001436 * vg + 1.003215 * vb));

  const encodeSrgb = (c: number): number => {
    return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1.0 / 2.4) - 0.055;
  };

  return [
    Math.round(Math.min(1, Math.max(0, encodeSrgb(lr))) * 255),
    Math.round(Math.min(1, Math.max(0, encodeSrgb(lg))) * 255),
    Math.round(Math.min(1, Math.max(0, encodeSrgb(lb))) * 255),
  ];
}

function parseNumbers(str: string | null | undefined): number[] {
  if (!str) return [];
  return str
    .trim()
    .split(/\s+/)
    .map((s) => parseFloat(s))
    .filter((n) => !isNaN(n));
}

function resolveColor(idxStr: string | null | undefined, colorTable: string[], defaultColor: string): string {
  if (!idxStr) return defaultColor;
  const idx = parseInt(idxStr, 10);
  if (!isNaN(idx) && idx >= 0 && idx < colorTable.length) {
    return colorTable[idx];
  }
  return defaultColor;
}

export function parseCdxmlDocument(xmlContent: string): CdxmlDocument {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlContent, 'text/xml');

  // Check XML parser errors
  const parseError = doc.querySelector('parsererror');
  if (parseError) {
    throw new Error(`CDXML Parse Error: ${parseError.textContent || 'Invalid XML'}`);
  }

  // 1. Color Table
  const colorTable: string[] = ['#000000', '#ffffff'];
  const colortableNode = doc.querySelector('colortable');
  if (colortableNode) {
    const colors = colortableNode.querySelectorAll('color');
    colors.forEach((col) => {
      const r = parseFloat(col.getAttribute('r') || '0');
      const g = parseFloat(col.getAttribute('g') || '0');
      const b = parseFloat(col.getAttribute('b') || '0');
      const [rU8, gU8, bU8] = genericRgbToSrgb(r, g, b);
      const hex = `#${rU8.toString(16).padStart(2, '0')}${gU8.toString(16).padStart(2, '0')}${bU8.toString(16).padStart(2, '0')}`;
      colorTable.push(hex);
    });
  } else {
    // ChemDraw standard CDXColorTable fallback palette
    colorTable.push(
      '#ffffff', // slot 2: White
      '#000000', // slot 3: Black
      '#ff0000', // slot 4: Red
      '#ffff00', // slot 5: Yellow
      '#00ff00', // slot 6: Green
      '#00ffff', // slot 7: Cyan
      '#0000ff', // slot 8: Blue
      '#ff00ff'  // slot 9: Magenta
    );
  }

  // 2. Font Table
  const fontTable = new Map<string, string>();
  const fonttableNode = doc.querySelector('fonttable');
  if (fonttableNode) {
    const fonts = fonttableNode.querySelectorAll('font');
    fonts.forEach((font) => {
      const id = font.getAttribute('id');
      const name = font.getAttribute('name');
      if (id && name) {
        fontTable.set(id, name);
      }
    });
  }

  // 3. Document Root Attributes & Settings
  const cdxmlNode = doc.querySelector('CDXML');
  const defaultPenColor = resolveColor(cdxmlNode?.getAttribute('color'), colorTable, '#000000');
  const defaultBgColor = resolveColor(cdxmlNode?.getAttribute('bgcolor'), colorTable, '#ffffff');

  const lineWidth = parseFloat(cdxmlNode?.getAttribute('LineWidth') || '0.6') || 0.6;
  const boldWidth = parseFloat(cdxmlNode?.getAttribute('BoldWidth') || '2.0') || 2.0;
  const bondLength = parseFloat(cdxmlNode?.getAttribute('BondLength') || '14.4') || 14.4;
  const bondSpacingRaw = parseFloat(cdxmlNode?.getAttribute('BondSpacing') || '18') || 18;
  const bondSpacing = (bondLength * (bondSpacingRaw / 100)) || 2.6;
  const hashSpacing = parseFloat(cdxmlNode?.getAttribute('HashSpacing') || '2.5') || 2.5;
  const marginWidth = parseFloat(cdxmlNode?.getAttribute('MarginWidth') || '1.6') || 1.6;
  const labelSize = parseFloat(cdxmlNode?.getAttribute('LabelSize') || '10') || 10;
  const captionSize = parseFloat(cdxmlNode?.getAttribute('CaptionSize') || '10') || 10;
  const showAtomStereo = cdxmlNode?.getAttribute('ShowAtomStereo') !== 'no';
  const showAtomEnhancedStereo = cdxmlNode?.getAttribute('ShowAtomEnhancedStereo') !== 'no';

  const settings: CdxmlSettings = {
    color: defaultPenColor,
    bgcolor: defaultBgColor,
    captionSize,
    labelSize,
    lineWidth,
    boldWidth,
    bondLength,
    bondSpacing,
    hashSpacing,
    marginWidth,
    showAtomStereo,
    showAtomEnhancedStereo,
  };

  const style: CdxmlStyle = {
    bondLength,
    bondStrokeWidth: lineWidth,
    boldWidth,
    doubleBondSpacing: bondSpacing,
    hashSpacing,
    atomLabelMargin: marginWidth,
    atomFontSize: labelSize,
  };

  // 4. Page Bounds
  const pageNode = doc.querySelector('page');
  const pageBbox = parseNumbers(pageNode?.getAttribute('BoundingBox'));
  const printMargins = parseNumbers(cdxmlNode?.getAttribute('PrintMargins') || pageNode?.getAttribute('PrintMargins'));

  const bounds: [number, number, number, number] = pageBbox.length >= 4
    ? [pageBbox[0], pageBbox[1], pageBbox[2], pageBbox[3]]
    : [0, 0, 540, 720];

  const margins: [number, number, number, number] = printMargins.length >= 4
    ? [printMargins[0], printMargins[1], printMargins[2], printMargins[3]]
    : [36, 36, 36, 36];

  const page: CdxmlPage = {
    id: parseInt(pageNode?.getAttribute('id') || '1', 10) || 1,
    bounds,
    printMargins: margins,
    width: Math.abs(bounds[2] - bounds[0]) || 540,
    height: Math.abs(bounds[3] - bounds[1]) || 720,
  };

  // Helper to parse text spans from a <t> element
  const parseTextSpans = (tElement: Element, fallbackSize: number): CdxmlTextSpan[] => {
    const spans: CdxmlTextSpan[] = [];
    const sElements = tElement.querySelectorAll('s');

    if (sElements.length === 0) {
      const rawText = tElement.textContent || '';
      if (rawText.trim().length > 0) {
        spans.push({
          text: rawText,
          fontSize: fallbackSize,
          isBold: false,
          isItalic: false,
          isUnderline: false,
          isSubscript: false,
          isSuperscript: false,
          color: defaultPenColor,
        });
      }
      return spans;
    }

    sElements.forEach((s) => {
      const text = s.textContent || '';
      if (!text) return;
      const fontId = s.getAttribute('font');
      const fontFamily = fontId ? fontTable.get(fontId) || 'Arial' : 'Arial';
      const sz = parseFloat(s.getAttribute('size') || '') || fallbackSize;
      const faceMask = parseInt(s.getAttribute('face') || '0', 10) || 0;
      const sColor = resolveColor(s.getAttribute('color'), colorTable, defaultPenColor);

      spans.push({
        text,
        fontFamily,
        fontSize: sz,
        color: sColor,
        isBold: (faceMask & 1) !== 0,
        isItalic: (faceMask & 2) !== 0,
        isUnderline: (faceMask & 4) !== 0,
        isSubscript: (faceMask & 32) !== 0,
        isSuperscript: (faceMask & 64) !== 0,
      });
    });

    return spans;
  };

  // 5. Traverse Nodes / Atoms (<n>)
  const atoms: CdxmlAtom[] = [];
  const atomIdSet = new Set<number>();
  const nElements = doc.querySelectorAll('n');

  nElements.forEach((nNode) => {
    const id = parseInt(nNode.getAttribute('id') || '0', 10);
    if (!id || atomIdSet.has(id)) return;
    atomIdSet.add(id);

    const pCoords = parseNumbers(nNode.getAttribute('p'));
    const pos: [number, number] = [pCoords[0] || 0, pCoords[1] || 0];
    const charge = parseInt(nNode.getAttribute('Charge') || '0', 10) || 0;
    const elementAttr = nNode.getAttribute('element') || nNode.getAttribute('Element');
    const nodeColor = resolveColor(nNode.getAttribute('color'), colorTable, defaultPenColor);
    const z = parseInt(nNode.getAttribute('Z') || '1000', 10) || 1000;

    // Check inner <t> label
    const tChild = nNode.querySelector(':scope > t');
    let customLabel: string | undefined;
    let formattedSpans: CdxmlTextSpan[] = [];
    let labelBbox: [number, number, number, number] | undefined;
    let labelPos: [number, number] | undefined;
    let labelAlignment: 'left' | 'center' | 'right' | 'stacked_center' = 'left';

    if (tChild) {
      formattedSpans = parseTextSpans(tChild, labelSize);
      customLabel = tChild.textContent || undefined;
      const bboxCoords = parseNumbers(tChild.getAttribute('BoundingBox'));
      if (bboxCoords.length >= 4) {
        labelBbox = [
          Math.min(bboxCoords[0], bboxCoords[2]),
          Math.min(bboxCoords[1], bboxCoords[3]),
          Math.max(bboxCoords[0], bboxCoords[2]),
          Math.max(bboxCoords[1], bboxCoords[3]),
        ];
      }
      const labelP = parseNumbers(tChild.getAttribute('p'));
      if (labelP.length >= 2) {
        labelPos = [labelP[0], labelP[1]];
      }
      const just = (tChild.getAttribute('Justification') || tChild.getAttribute('LabelJustification') || '').toLowerCase();
      if (just === 'right') labelAlignment = 'right';
      else if (just === 'center') labelAlignment = 'center';
      else if (just === 'stacked_center') labelAlignment = 'stacked_center';
    }

    // Infer element symbol
    let element = elementAttr || 'C';
    const parsedNum = parseInt(element, 10);
    if (!isNaN(parsedNum) && ATOMIC_NUMBER_TO_SYMBOL[parsedNum]) {
      element = ATOMIC_NUMBER_TO_SYMBOL[parsedNum];
    } else if (!elementAttr && customLabel) {
      const match = customLabel.match(/^[A-Z][a-z]?/);
      if (match) element = match[0];
    }

    atoms.push({
      id,
      element,
      pos,
      charge,
      customLabel,
      labelBbox,
      labelPos,
      formattedSpans,
      color: nodeColor,
      nodeType: nNode.getAttribute('NodeType') || undefined,
      labelAlignment,
      labelRotationDeg: 0,
      visible: nNode.getAttribute('Visible') !== 'no',
      z,
    });
  });

  // 6. Traverse Chemical Bonds (<b>)
  const bonds: CdxmlBond[] = [];
  const bElements = doc.querySelectorAll('b');

  bElements.forEach((bNode) => {
    const id = parseInt(bNode.getAttribute('id') || '0', 10);
    const source = parseInt(bNode.getAttribute('B') || '0', 10);
    const target = parseInt(bNode.getAttribute('E') || '0', 10);
    if (!source || !target || !atomIdSet.has(source) || !atomIdSet.has(target)) return;

    const orderStr = bNode.getAttribute('Order') || '1';
    const displayStr = bNode.getAttribute('Display') || '';
    const display2Str = bNode.getAttribute('Display2') || '';
    const doublePosStr = bNode.getAttribute('DoublePosition');
    const bColor = resolveColor(bNode.getAttribute('color'), colorTable, defaultPenColor);
    const z = parseInt(bNode.getAttribute('Z') || '500', 10) || 500;

    let bondType: CdxmlBondType = 'Single';
    let order = 1;
    let swapEndpoints = false;

    switch (displayStr) {
      case 'WedgedSolidBegin':
      case 'WedgeBegin':
        bondType = 'Wedge';
        break;
      case 'WedgedSolidEnd':
      case 'WedgeEnd':
        bondType = 'Wedge';
        swapEndpoints = true;
        break;
      case 'HollowWedgeBegin':
        bondType = 'HollowWedge';
        break;
      case 'HollowWedgeEnd':
        bondType = 'HollowWedge';
        swapEndpoints = true;
        break;
      case 'WedgedHashBegin':
      case 'HashBegin':
        bondType = 'Hash';
        break;
      case 'WedgedHashEnd':
      case 'HashEnd':
        bondType = 'Hash';
        swapEndpoints = true;
        break;
      case 'Hash':
        bondType = 'HashParallel';
        break;
      case 'Bold':
        bondType = 'Bold';
        break;
      case 'Dash':
        bondType = 'HashedLine';
        break;
      case 'Wavy':
        bondType = 'Wavy';
        break;
      case 'Dative':
        bondType = 'Dative';
        break;
      case 'DoubleEither':
        bondType = 'DoubleEither';
        break;
      default:
        if (orderStr === '2') {
          bondType = 'Double';
          order = 2;
        } else if (orderStr === '3') {
          bondType = 'Triple';
          order = 3;
        } else if (orderStr === '4' || orderStr === '0.5' || display2Str === 'Dash') {
          bondType = 'Aromatic';
          order = 2;
        } else {
          bondType = 'Single';
          order = 1;
        }
    }

    const bondLenLocal = parseFloat(bNode.getAttribute('BondLength') || '') || bondLength;
    const bondSpacingAbs = parseFloat(bNode.getAttribute('BondSpacingAbs') || '');
    const bondSpacingPct = parseFloat(bNode.getAttribute('BondSpacing') || '');
    let customDoubleSpacing: number | undefined;
    if (!isNaN(bondSpacingAbs) && bondSpacingAbs > 0) {
      customDoubleSpacing = bondSpacingAbs;
    } else if (!isNaN(bondSpacingPct) && bondSpacingPct > 0) {
      customDoubleSpacing = Math.max(1.0, bondLenLocal * (bondSpacingPct / 100));
    }

    let doublePosition: 'Center' | 'Left' | 'Right' | undefined;
    if (doublePosStr === 'Left') doublePosition = 'Left';
    else if (doublePosStr === 'Right') doublePosition = 'Right';
    else if (doublePosStr === 'Center') doublePosition = 'Center';

    const bSrc = swapEndpoints ? target : source;
    const bTgt = swapEndpoints ? source : target;

    const hashSpacing = parseFloat(bNode.getAttribute('HashSpacing') || '') || undefined;
    const crossingBondsStr = bNode.getAttribute('CrossingBonds') || '';
    const crossingBondIds = crossingBondsStr
      ? crossingBondsStr.split(/\s+/).map((s) => parseInt(s, 10)).filter((n) => !isNaN(n) && n > 0)
      : undefined;

    bonds.push({
      id,
      source: bSrc,
      target: bTgt,
      bondType,
      order,
      doublePosition,
      doubleSpacing: customDoubleSpacing,
      hashSpacing,
      crossingBondIds: crossingBondIds && crossingBondIds.length > 0 ? crossingBondIds : undefined,
      color: bColor,
      lineWidth: parseFloat(bNode.getAttribute('LineWidth') || '') || lineWidth,
      boldWidth: parseFloat(bNode.getAttribute('BoldWidth') || '') || boldWidth,
      z,
    });
  });

  // 7. Traverse Vector Graphics (<graphic>, <curve>, <t>)
  const graphics: GraphicKind[] = [];
  let graphicCounter = 1;

  // Graphics elements
  const graphicNodes = doc.querySelectorAll('graphic');
  graphicNodes.forEach((g) => {
    const id = parseInt(g.getAttribute('id') || `${graphicCounter++}`, 10);
    const gType = g.getAttribute('GraphicType') || 'Line';
    const gColor = resolveColor(g.getAttribute('color'), colorTable, defaultPenColor);
    const gFill = g.getAttribute('FillType') === 'Solid' ? resolveColor(g.getAttribute('color'), colorTable, defaultPenColor) : undefined;
    const strokeW = parseFloat(g.getAttribute('LineWidth') || '') || lineWidth;
    const dashed = g.getAttribute('LineType') === 'Dashed';

    if (gType === 'Line') {
      const p1 = parseNumbers(g.getAttribute('LineStart'));
      const p2 = parseNumbers(g.getAttribute('LineEnd'));
      const bbox = parseNumbers(g.getAttribute('BoundingBox'));
      const start: [number, number] = p1.length >= 2 ? [p1[0], p1[1]] : [bbox[0] || 0, bbox[1] || 0];
      const end: [number, number] = p2.length >= 2 ? [p2[0], p2[1]] : [bbox[2] || 0, bbox[3] || 0];
      const arrowAttr = g.getAttribute('ArrowType');

      if (arrowAttr) {
        let aType: ArrowType = 'Full';
        if (arrowAttr.toLowerCase().includes('curved')) aType = 'Curved';
        else if (arrowAttr.includes('HalfLeft') || arrowAttr.includes('Resonance')) aType = 'HalfLeft';
        else if (arrowAttr.includes('HalfRight')) aType = 'HalfRight';
        else if (arrowAttr.includes('Equilibrium') || arrowAttr.includes('Reversible')) aType = 'Equilibrium';
        else if (arrowAttr.includes('Retro')) aType = 'Retrosynthetic';
        else if (arrowAttr.includes('Hollow')) aType = 'Hollow';
        else if (arrowAttr.includes('NoHead')) aType = 'NoHead';

        const centerNums = parseNumbers(g.getAttribute('Center'));
        const angularSize = parseFloat(g.getAttribute('AngularSize') || '');

        graphics.push({
          type: 'arrow',
          id,
          start,
          end,
          arrowType: aType,
          headSize: parseFloat(g.getAttribute('HeadSize') || '10') || 10,
          strokeWidth: strokeW,
          dashed,
          color: gColor,
          center: centerNums.length >= 2 ? [centerNums[0], centerNums[1]] : undefined,
          angularSize: !isNaN(angularSize) ? angularSize : undefined,
        });
      } else if (p1.length >= 2 || bbox.length >= 4) {
        graphics.push({
          type: 'line',
          id,
          start,
          end,
          strokeWidth: strokeW,
          dashed,
          color: gColor,
        });
      }
    } else if (gType === 'Bracket') {
      const bbox = parseNumbers(g.getAttribute('BoundingBox'));
      const bTypeStr = g.getAttribute('BracketType') || 'Square';
      let bracketType: BracketType = 'Square';
      if (bTypeStr === 'Round') bracketType = 'Round';
      else if (bTypeStr === 'Curly') bracketType = 'Curly';

      if (bbox.length >= 4) {
        const x1 = bbox[0];
        const y1 = bbox[1];
        const x2 = bbox[2];
        const y2 = bbox[3];
        const isSingle = Math.abs(x1 - x2) < 0.5 || Math.abs(y1 - y2) < 0.5;
        const bounds: [number, number, number, number] = isSingle
          ? [x1, y1, x2, y2]
          : [Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)];
        const rawLip = parseFloat(g.getAttribute('LipSize') || '60') || 60;
        // ChemDraw LipSize=60 corresponds to 14.4 pt (scale 0.24)
        const lipSize = rawLip > 20 ? rawLip * 0.24 : rawLip;

        graphics.push({
          type: 'bracket',
          id,
          bounds,
          bracketType,
          lipSize,
          singleSided: isSingle,
          chargeLabel: g.getAttribute('BracketCharge') || undefined,
          color: gColor,
        });
      }
    } else if (gType === 'Oval' || gType === 'Circle') {
      const bbox = parseNumbers(g.getAttribute('BoundingBox'));
      if (bbox.length >= 4) {
        const cx = (bbox[0] + bbox[2]) / 2;
        const cy = (bbox[1] + bbox[3]) / 2;
        const rx = Math.abs(bbox[2] - bbox[0]) / 2;
        graphics.push({
          type: 'circle',
          id,
          center: [cx, cy],
          radius: rx,
          strokeWidth: strokeW,
          filled: Boolean(gFill),
          color: gColor,
          fillColor: gFill,
        });
      }
    } else if (gType === 'Rectangle') {
      const bbox = parseNumbers(g.getAttribute('BoundingBox'));
      if (bbox.length >= 4) {
        graphics.push({
          type: 'rectangle',
          id,
          bounds: [
            Math.min(bbox[0], bbox[2]),
            Math.min(bbox[1], bbox[3]),
            Math.max(bbox[0], bbox[2]),
            Math.max(bbox[1], bbox[3]),
          ],
          strokeWidth: strokeW,
          filled: Boolean(gFill),
          color: gColor,
          fillColor: gFill,
        });
      }
    }
  });

  // Arrow elements
  const arrowNodes = doc.querySelectorAll('arrow');
  arrowNodes.forEach((a) => {
    const id = parseInt(a.getAttribute('id') || `${graphicCounter++}`, 10);
    const headSize = parseFloat(a.getAttribute('HeadSize') || '10') || 10;
    const strokeW = parseFloat(a.getAttribute('LineWidth') || '') || lineWidth;
    const aColor = resolveColor(a.getAttribute('color'), colorTable, defaultPenColor);
    const arrowTypeStr = a.getAttribute('ArrowType') || 'Full';

    let arrowType: ArrowType = 'Full';
    if (arrowTypeStr === 'HalfLeft') arrowType = 'HalfLeft';
    else if (arrowTypeStr === 'HalfRight') arrowType = 'HalfRight';
    else if (arrowTypeStr === 'Resonance') arrowType = 'Resonance';
    else if (arrowTypeStr === 'Equilibrium') arrowType = 'Equilibrium';
    else if (arrowTypeStr === 'Retrosynthetic') arrowType = 'Retrosynthetic';
    else if (arrowTypeStr === 'Hollow') arrowType = 'Hollow';
    else if (arrowTypeStr === 'NoHead') arrowType = 'NoHead';

    const p1 = parseNumbers(a.getAttribute('Head') || a.getAttribute('LineStart'));
    const p2 = parseNumbers(a.getAttribute('Tail') || a.getAttribute('LineEnd'));
    const centerCoords = parseNumbers(a.getAttribute('Center'));
    const center: [number, number] | undefined =
      centerCoords.length >= 2 ? [centerCoords[0], centerCoords[1]] : undefined;
    const rawAng = parseFloat(a.getAttribute('AngularSize') || a.getAttribute('AngularSizeDeg') || '0');
    const angularSize = Math.abs(rawAng) > 360 ? rawAng / 65536 : (rawAng || undefined);

    if (p1.length >= 2 && p2.length >= 2) {
      graphics.push({
        type: 'arrow',
        id,
        start: [p2[0], p2[1]],
        end: [p1[0], p1[1]],
        arrowType,
        headSize,
        strokeWidth: strokeW,
        dashed: a.getAttribute('LineType') === 'Dashed',
        color: aColor,
        center,
        angularSize,
      });
    }
  });

  // Curve elements (<curve>)
  const curveNodes = doc.querySelectorAll('curve');
  curveNodes.forEach((c) => {
    const id = parseInt(c.getAttribute('id') || `${graphicCounter++}`, 10);
    const strokeW = parseFloat(c.getAttribute('LineWidth') || '') || lineWidth;
    const cColor = resolveColor(c.getAttribute('color'), colorTable, defaultPenColor);
    const rawPoints = parseNumbers(c.getAttribute('CurvePoints') || c.getAttribute('Points'));
    const points: [number, number][] = [];
    for (let i = 0; i + 1 < rawPoints.length; i += 2) {
      points.push([rawPoints[i], rawPoints[i + 1]]);
    }
    if (points.length >= 2) {
      graphics.push({
        type: 'curve',
        id,
        points,
        strokeWidth: strokeW,
        color: cColor,
        closed: c.getAttribute('Closed') === 'yes',
        filled: c.getAttribute('FillType') === 'Solid',
        fillColor: c.getAttribute('FillType') === 'Solid' ? cColor : undefined,
      });
    }
  });

  // Free-standing Text Box elements (<t> outside <n> and outside <objecttag>)
  const tNodes = doc.querySelectorAll('t');
  tNodes.forEach((t) => {
    // Skip if parent is <n> (already parsed as atom label) or inside <objecttag> (handled below)
    if (t.parentElement?.tagName.toLowerCase() === 'n' || t.closest('objecttag')) return;

    const id = parseInt(t.getAttribute('id') || `${graphicCounter++}`, 10);
    const pCoords = parseNumbers(t.getAttribute('p'));
    const bboxCoords = parseNumbers(t.getAttribute('BoundingBox'));
    const spans = parseTextSpans(t, captionSize);
    if (spans.length === 0) return;

    const pos: [number, number] = pCoords.length >= 2 ? [pCoords[0], pCoords[1]] : [0, 0];
    const justStr = (t.getAttribute('Justification') || 'left').toLowerCase();
    let justification: 'left' | 'center' | 'right' = 'left';
    if (justStr === 'center') justification = 'center';
    else if (justStr === 'right') justification = 'right';

    graphics.push({
      type: 'textBox',
      id,
      pos,
      spans,
      bounds: bboxCoords.length >= 4 ? [bboxCoords[0], bboxCoords[1], bboxCoords[2], bboxCoords[3]] : undefined,
      justification,
      rotationDeg: (parseFloat(t.getAttribute('RotationAngle') || '0') / 65536) || 0,
    });
  });

  // 8. Object Tags (<objecttag>) - Chiral Stereocenters, Enhanced Stereo, Residue IDs
  const objectTagNodes = doc.querySelectorAll('objecttag');
  objectTagNodes.forEach((ot) => {
    if (ot.getAttribute('Visible') === 'no') return;
    const tagName = (ot.getAttribute('Name') || '').toLowerCase();
    if (tagName === 'stereo' && !showAtomStereo) return;
    if (tagName === 'enhancedstereo' && !showAtomEnhancedStereo) return;

    const tChildren = ot.querySelectorAll('t');
    tChildren.forEach((t) => {
      const id = parseInt(ot.getAttribute('id') || t.getAttribute('id') || `${graphicCounter++}`, 10);
      const pCoords = parseNumbers(t.getAttribute('p'));
      const bboxCoords = parseNumbers(t.getAttribute('BoundingBox'));
      const spans = parseTextSpans(t, captionSize);
      if (spans.length === 0) return;

      if (tagName === 'stereo') {
        for (const sp of spans) {
          const tr = sp.text.trim();
          if (tr.startsWith('(') && tr.endsWith(')') && tr.length >= 3) {
            sp.text = tr.slice(1, -1);
          }
        }
      }

      const pos: [number, number] = pCoords.length >= 2 ? [pCoords[0], pCoords[1]] : [0, 0];
      let justification: 'left' | 'center' | 'right' = 'left';
      if (tagName === 'stereo' && bboxCoords.length >= 4) {
        pos[0] = (bboxCoords[0] + bboxCoords[2]) * 0.5;
        justification = 'center';
      } else {
        const justStr = (t.getAttribute('Justification') || 'left').toLowerCase();
        if (justStr === 'center') justification = 'center';
        else if (justStr === 'right') justification = 'right';
      }

      graphics.push({
        type: 'textBox',
        id,
        pos,
        spans,
        bounds: bboxCoords.length >= 4 ? [bboxCoords[0], bboxCoords[1], bboxCoords[2], bboxCoords[3]] : undefined,
        justification,
        rotationDeg: (parseFloat(t.getAttribute('RotationAngle') || '0') / 65536) || 0,
      });
    });
  });

  return {
    page,
    style,
    atoms,
    bonds,
    graphics,
    colorTable,
    fontTable,
    settings,
    rawXml: xmlContent,
  };
}

/**
 * Builds a compatible Molecule object from a parsed CDXML document
 * so all chemical actions, formula computation, and tool pickers function normally.
 */
export function buildMoleculeFromCdxml(cdxml: CdxmlDocument): Molecule {
  const atoms: Atom[] = cdxml.atoms.map((a) => {
    let el = a.element;
    const num = parseInt(el, 10);
    if (!isNaN(num) && ATOMIC_NUMBER_TO_SYMBOL[num]) {
      el = ATOMIC_NUMBER_TO_SYMBOL[num];
    }
    return {
      id: a.id,
      element: el as ElementSymbol,
      pos: [a.pos[0], a.pos[1]],
      charge: a.charge,
      custom_label: a.customLabel,
      color: a.color,
    };
  });

  const toBondType = (t: CdxmlBondType): BondType => {
    if (t === 'DoubleEither') return 'Double';
    if (t === 'HashParallel') return 'Hash';
    return t as BondType;
  };

  const bonds: Bond[] = cdxml.bonds.map((b) => ({
    id: b.id,
    source: b.source,
    target: b.target,
    bond_type: toBondType(b.bondType),
    double_position: b.doublePosition,
    color: b.color,
  }));

  const arrows: ReactionArrow[] = [];
  const brackets: DrawingBracket[] = [];
  const shapes: DrawingShape[] = [];
  const texts: TextAnnotation[] = [];

  for (const g of cdxml.graphics) {
    if (g.type === 'arrow') {
      arrows.push({
        id: g.id,
        start_pos: [g.start[0], g.start[1]],
        end_pos: [g.end[0], g.end[1]],
        arrow_type: 'reaction',
      });
    } else if (g.type === 'bracket') {
      brackets.push({
        id: g.id,
        start_pos: [g.bounds[0], g.bounds[1]],
        end_pos: [g.bounds[2], g.bounds[3]],
        bracket_type: 'square',
      });
    } else if (g.type === 'rectangle') {
      shapes.push({
        id: g.id,
        shape_type: 'rectangle',
        start_pos: [g.bounds[0], g.bounds[1]],
        end_pos: [g.bounds[2], g.bounds[3]],
      });
    } else if (g.type === 'circle') {
      shapes.push({
        id: g.id,
        shape_type: 'oval',
        start_pos: [g.center[0] - g.radius, g.center[1] - g.radius],
        end_pos: [g.center[0] + g.radius, g.center[1] + g.radius],
      });
    } else if (g.type === 'textBox') {
      texts.push({
        id: g.id,
        pos: [g.pos[0], g.pos[1]],
        text: g.spans.map((s) => s.text).join(''),
        fontSize: g.spans[0]?.fontSize || 12,
        bold: g.spans.some((s) => s.isBold),
        italic: g.spans.some((s) => s.isItalic),
        color: g.spans[0]?.color,
        alignment: g.justification,
        boundingBox: g.bounds,
      });
    }
  }

  return {
    atoms,
    bonds,
    arrows,
    brackets,
    shapes,
    texts,
  };
}
