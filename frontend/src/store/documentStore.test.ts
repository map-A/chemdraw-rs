import { describe, expect, it } from 'vitest';
import { documentStore } from './documentStore';

describe('documentStore viewport & hover reactivity isolation', () => {
  it('fires viewportListeners without firing structural subscribe() or chemdraw-document-changed', () => {
    const docId = documentStore.createNewDocument('canvas');
    let structuralCalls = 0;
    let viewportCalls = 0;
    let hoverCalls = 0;
    let windowEvents = 0;

    const onChanged = () => {
      windowEvents++;
    };
    window.addEventListener('chemdraw-document-changed', onChanged);
    const unsubDoc = documentStore.subscribe(() => {
      structuralCalls++;
    });
    const unsubVp = documentStore.subscribeViewport(() => {
      viewportCalls++;
    });
    const unsubHover = documentStore.subscribeHover(() => {
      hoverCalls++;
    });

    try {
      documentStore.setPanZoom([120, -40], 1.5, docId);
      expect(viewportCalls).toBe(1);
      expect(structuralCalls).toBe(0);
      expect(windowEvents).toBe(0);

      // Identical viewport update is a no-op
      documentStore.setPanZoom([120, -40], 1.5, docId);
      expect(viewportCalls).toBe(1);

      // Hover notifications stay isolated from structural listeners & deduplicate identical targets
      documentStore.setHovered(42, null, docId);
      documentStore.setHovered(42, null, docId);
      expect(hoverCalls).toBe(1);
      expect(structuralCalls).toBe(0);

      // Structural change notifies structural listeners & updates stereochemistry flag
      const doc = documentStore.getDocument(docId)!;
      const prevStereo = Boolean(doc.style.show_stereochemistry);
      documentStore.toggleShowStereochemistry();
      expect(doc.style.show_stereochemistry).toBe(!prevStereo);
      expect(structuralCalls).toBeGreaterThanOrEqual(1);
    } finally {
      unsubDoc();
      unsubVp();
      unsubHover();
      window.removeEventListener('chemdraw-document-changed', onChanged);
      documentStore.closeDocument(docId);
    }
  });
});
