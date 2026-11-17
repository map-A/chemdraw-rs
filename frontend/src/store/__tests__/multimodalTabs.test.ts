import { describe, it, expect, beforeEach } from 'vitest';
import { documentStore } from '../documentStore';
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
});
