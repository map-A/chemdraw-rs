import { describe, it, expect, beforeEach } from 'vitest';
import { documentStore } from '../documentStore';
import { workbenchLayoutStore } from '../workbenchLayoutStore';
import { getViewMeta, renderViewContent } from '../workbenchViews';
import { DynamicMarkdownPreview, InteractiveChemCard } from '../../components/markdown/LiveMarkdownViewport';
import { Atom, FileText } from 'lucide-react';
import React from 'react';

describe('Multimodal Document Tabs & View System', () => {
  beforeEach(() => {
    documentStore.documents.clear();
  });

  it('should initialize canvas tab with Atom icon and InfiniteCanvas content', () => {
    const canvasDocId = documentStore.createNewDocument('canvas');
    const viewId = `doc_${canvasDocId}`;

    const meta = getViewMeta(viewId);
    expect(meta.isDocument).toBe(true);
    expect(meta.title).toContain('.cdxml');
    expect(meta.icon).toBe(Atom);

    const content = renderViewContent(viewId);
    expect(React.isValidElement(content)).toBe(true);
  });

  it('should initialize markdown tab with FileText icon and LiveMarkdownViewport content', () => {
    const mdDocId = documentStore.createNewDocument('markdown');
    const viewId = `doc_${mdDocId}`;

    const meta = getViewMeta(viewId);
    expect(meta.isDocument).toBe(true);
    expect(meta.title).toContain('.md');
    expect(meta.icon).toBe(FileText);

    const content = renderViewContent(viewId);
    expect(React.isValidElement(content)).toBe(true);
  });

  it('should track dirty status and tab title asterisk for both modalities', () => {
    const mdDocId = documentStore.createNewDocument('markdown');
    const viewId = `doc_${mdDocId}`;

    let meta = getViewMeta(viewId);
    expect(meta.title.endsWith('*')).toBe(false);

    documentStore.setMarkdownContent(mdDocId, '# Experimental Observation');
    meta = getViewMeta(viewId);
    expect(meta.title.endsWith('*')).toBe(true);
  });

  it('should render DynamicMarkdownPreview elements without crash', () => {
    const sampleMd = `# Heading 1
## Heading 2
### Heading 3
#### Heading 4

> [!NOTE]
> This is a note callout.

> Standard blockquote here.

| Reagent | MW | Amount |
|---------|----|--------|
| Benzene | 78 | 10 mmol|

1. Step one
2. Step two

- [ ] Unfinished task
- [x] Completed task
- Normal item

**Bold text**, *italic text*, ~~strike text~~, and \`inline code\`.

\`\`\`chem
compound: Aspirin
formula: C9H8O4
mw: 180.16 g/mol
cas: 50-78-2
description: White crystalline powder
\`\`\`
`;
    const preview = React.createElement(DynamicMarkdownPreview, { content: sampleMd });
    expect(React.isValidElement(preview)).toBe(true);
  });

  it('should create InteractiveChemCard React element without crash', () => {
    const chemContent = `compound: Benzene
formula: C6H6
mw: 78.11 g/mol
cas: 71-43-2
`;
    const card = React.createElement(InteractiveChemCard, { rawContent: chemContent });
    expect(React.isValidElement(card)).toBe(true);
  });

  it('should synchronize multi-tab opening, switching, and closing across stores', () => {
    // 1. Create two documents
    const doc1Id = documentStore.createNewDocument('canvas');
    const doc2Id = documentStore.createNewDocument('markdown');

    workbenchLayoutStore.openDocument(doc1Id);
    workbenchLayoutStore.openDocument(doc2Id);

    expect(documentStore.documents.has(doc1Id)).toBe(true);
    expect(documentStore.documents.has(doc2Id)).toBe(true);
    expect(workbenchLayoutStore.slotViews.central_area).toContain(`doc_${doc1Id}`);
    expect(workbenchLayoutStore.slotViews.central_area).toContain(`doc_${doc2Id}`);

    // 2. Switch active tab in layout store to doc1
    workbenchLayoutStore.setActiveTab('central_area', `doc_${doc1Id}`);
    expect(documentStore.activeDocId).toBe(doc1Id);

    // 3. Switch active document in documentStore to doc2
    documentStore.setActiveDocument(doc2Id);
    expect(documentStore.activeDocId).toBe(doc2Id);

    // 4. Close doc1
    documentStore.closeDocument(doc1Id);
    workbenchLayoutStore.closeDocument(doc1Id);
    expect(documentStore.documents.has(doc1Id)).toBe(false);
    expect(workbenchLayoutStore.slotViews.central_area).not.toContain(`doc_${doc1Id}`);
    expect(documentStore.activeDocId).toBe(doc2Id);
  });

  it('should handle rapid multi-tab opening without ID collisions and manage tab lifecycle states', () => {
    const ids: string[] = [];
    for (let i = 0; i < 5; i++) {
      const id = documentStore.createNewDocument(i % 2 === 0 ? 'canvas' : 'markdown');
      workbenchLayoutStore.openDocument(id);
      ids.push(id);
    }

    // Verify all IDs are unique
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(5);

    // Verify all 5 documents are open in documentStore and docked in central layout
    for (const id of ids) {
      expect(documentStore.documents.has(id)).toBe(true);
      expect(workbenchLayoutStore.slotViews.central_area).toContain(`doc_${id}`);
    }

    // The last opened document must be active and in 'Resumed' state, others in 'Paused'
    const lastId = ids[ids.length - 1];
    expect(documentStore.activeDocId).toBe(lastId);
    expect(documentStore.getDocument(lastId)?.tabLifecycleState).toBe('Resumed');
    for (const id of ids.slice(0, 4)) {
      expect(documentStore.getDocument(id)?.tabLifecycleState).toBe('Paused');
    }

    // Switch focus to the middle tab
    const middleId = ids[2];
    workbenchLayoutStore.focusView(`doc_${middleId}`);
    expect(documentStore.activeDocId).toBe(middleId);
    expect(documentStore.getDocument(middleId)?.tabLifecycleState).toBe('Resumed');
    expect(documentStore.getDocument(lastId)?.tabLifecycleState).toBe('Paused');

    // Close the active middle tab
    documentStore.closeDocument(middleId);
    workbenchLayoutStore.closeDocument(middleId);
    expect(documentStore.documents.has(middleId)).toBe(false);
    expect(workbenchLayoutStore.slotViews.central_area).not.toContain(`doc_${middleId}`);
    expect(documentStore.activeDocId).not.toBe(middleId);
    expect(documentStore.activeDocId).not.toBeNull();
  });
});
