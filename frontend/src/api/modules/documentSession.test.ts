import { describe, expect, it } from 'vitest';
import {
  applySceneDiffToCache,
  createEmptyFragmentSceneCache,
  type SceneDiffDto,
} from './documentSession';
import { hitTestSceneLocal } from '../../canvas/renderers/renderSceneCanvas';

function makeDiff(partial: Partial<SceneDiffDto>): SceneDiffDto {
  return {
    is_full_replace: false,
    upserted_fragments: [],
    removed_fragment_ids: [],
    graphics_nodes: null,
    bounds: [0, 0, 100, 100],
    bg_color: [1, 1, 1],
    default_color: [0, 0, 0],
    hit_index: { atoms: [], bonds: [], graphics: [] },
    ...partial,
  };
}

describe('documentSession fragment scene cache', () => {
  it('merges upserted fragments, removes deleted fragments, and sorts nodes by (z, prio, seq)', () => {
    const cache = createEmptyFragmentSceneCache();

    const scene1 = applySceneDiffToCache(
      cache,
      makeDiff({
        upserted_fragments: [
          {
            fragment_id: 1,
            bbox: [0, 0, 50, 50],
            nodes: [
              { z: 10, prio: 1, seq: 2, kind: { Path: { segments: [], fill: null, stroke: null, clip: null } } },
            ],
          },
          {
            fragment_id: 2,
            bbox: [60, 0, 100, 50],
            nodes: [
              { z: 5, prio: 0, seq: 1, kind: { Path: { segments: [], fill: null, stroke: null, clip: null } } },
            ],
          },
        ],
        graphics_nodes: [
          { z: 7, prio: 2, seq: 0, kind: { Path: { segments: [], fill: null, stroke: null, clip: null } } },
        ],
        hit_index: {
          atoms: [{ id: 101, fragment_id: 1, pos: [10, 20], element: 'O', bounds: [4, 14, 16, 26] }],
          bonds: [{ id: 201, fragment_id: 1, source: 101, target: 102, p1: [10, 20], p2: [40, 20], order: 1 }],
          graphics: [{ id: 301, kind: 'TextBox', z_index: 7, bounds: [70, 70, 95, 85] }],
        },
      })
    );

    expect(scene1.nodes.map((n) => n.z)).toEqual([5, 7, 10]);
    expect(scene1.hit_boxes).toEqual([
      { kind: 'Atom', id: 101, bounds: [4, 14, 16, 26] },
      { kind: 'Bond', id: 201, bounds: [10, 20, 40, 20] },
      { kind: 'TextBox', id: 301, bounds: [70, 70, 95, 85] },
    ]);

    const hitText = hitTestSceneLocal({ atoms: [], bonds: [] }, scene1, 80, 78, 1.0);
    expect(hitText.textId).toBe(301);

    const hitAtom = hitTestSceneLocal({ atoms: [], bonds: [] }, scene1, 10, 20, 1.0);
    expect(hitAtom.atomId).toBe(101);

    const scene2 = applySceneDiffToCache(
      cache,
      makeDiff({
        removed_fragment_ids: [2],
      })
    );

    expect(scene2.nodes.map((n) => n.z)).toEqual([7, 10]);
  });
});
