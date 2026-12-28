import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import GrandOpeningOverlay from '../src/components/GrandOpeningOverlay.jsx';
import MotionSceneStage from '../src/components/MotionSceneStage.jsx';
import {
  GRAND_OPENING_CUTS,
  MOTION_SCENES,
  resolveMotionScene,
} from '../src/data/motionScenes.js';
import { SCENARIO_LIST } from '../src/data/scenarios.js';

afterEach(() => {
  cleanup();
});

describe('Motion-Comic Opening Stage & High-Detail Artworks (#112)', () => {
  it('ships optimized WebP illustrations on disk for all 3 Grand Opening cuts and all 5 scenarios', () => {
    const publicDir = resolve(process.cwd(), 'public');

    for (const cutKey of GRAND_OPENING_CUTS) {
      const scene = resolveMotionScene(cutKey, 0);
      expect(scene.image).toMatch(/^\/images\/openings\/.+\.webp$/);
      expect(existsSync(resolve(publicDir, scene.image.slice(1))), scene.image).toBe(true);
    }

    for (const sc of SCENARIO_LIST) {
      expect(MOTION_SCENES[sc.id]).toBeDefined();
      const cut0 = resolveMotionScene(sc.id, 0);
      const cut1 = resolveMotionScene(sc.id, 1);
      const cut2 = resolveMotionScene(sc.id, 2);
      const cut3 = resolveMotionScene(sc.id, 3);
      for (const cut of [cut0, cut1, cut2, cut3]) {
        expect(existsSync(resolve(publicDir, cut.image.slice(1))), cut.image).toBe(true);
      }
      expect(cut0.image).not.toBe(cut1.image);
      expect(cut0.camera).not.toEqual(cut1.camera);
      expect(cut2.camera).not.toEqual(cut3.camera);
    }
  });

  it('switches across all 3 high-detail Grand Opening cuts during story progression', () => {
    const onComplete = vi.fn();
    const { container } = render(
      <GrandOpeningOverlay lang="ja" onComplete={onComplete} />
    );

    const getImgSrc = () => container.querySelector('.motion-scene-image')?.getAttribute('src');

    // Cut 1: Stormy Miskatonic Library exterior
    expect(getImgSrc()).toBe('/images/openings/grand-cut1-storm.webp');
    expect(container.querySelector('.motion-fx-canvas')).toBeInTheDocument();

    // Advance -> Cut 2: 5 Wax-sealed dispatches & glowing rune cards
    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(getImgSrc()).toBe('/images/openings/grand-cut2-dispatches.webp');

    // Advance -> Cut 3: Open leather ledger & fireplace
    fireEvent.click(screen.getByRole('button', { name: '次へ' }));
    expect(getImgSrc()).toBe('/images/openings/grand-cut3-ledger.webp');
  });

  it('falls back gracefully to SceneIllustrationCanvas if an illustration fails to load', () => {
    const { container } = render(
      <MotionSceneStage sceneKey="elder_spire" cutIndex={0} mood="lucid" />
    );

    const img = container.querySelector('.motion-scene-image');
    expect(img).toBeInTheDocument();
    expect(container.querySelector('.motion-scene-stage.mood-lucid')).toBeInTheDocument();

    fireEvent.error(img);
    expect(container.querySelector('.motion-scene-image')).not.toBeInTheDocument();
    expect(container.querySelector('.motion-scene-fallback')).toBeInTheDocument();
  });
});
