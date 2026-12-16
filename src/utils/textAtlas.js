import * as THREE from 'three';
import defaultLanguages from '../data/languageData.json';

const ATLAS_WIDTH = 4096;
const ATLAS_HEIGHT = 2048;
const GRID_COLS = 9;

/**
 * Generates an offscreen HTML5 Canvas texture atlas for all 117 "I love you"
 * translations and returns the Three.js CanvasTexture alongside per-language
 * UV bounding boxes ({ uOffset, vOffset, uScale, vScale, aspect }).
 */
export function createTextAtlas(languages = defaultLanguages, maxAnisotropy = 8) {
  const count = languages.length;
  const cols = GRID_COLS;
  const rows = Math.ceil(count / cols);

  const cellW = Math.floor(ATLAS_WIDTH / cols);
  const cellH = Math.floor(ATLAS_HEIGHT / rows);

  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_WIDTH;
  canvas.height = ATLAS_HEIGHT;

  const ctx = canvas.getContext('2d', { alpha: true });
  ctx.clearRect(0, 0, ATLAS_WIDTH, ATLAS_HEIGHT);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  const fontFamilyStack =
    '"Cormorant Garamond", "Georgia", "Noto Serif", "Nirmala UI", "Microsoft YaHei", "Meiryo", "Malgun Gothic", "Leelawadee UI", "Gadugi", "Nyala", "Sylfaen", "Segoe UI", sans-serif';

  const baseFontSize = 58;
  const maxTextWidth = cellW - 30;
  const boxH = cellH - 14; // Keeps >= 7px guard margin above and below each row
  const maxInkHeight = boxH - 18;

  const regions = languages.map((entry, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);

    const cx = col * cellW + cellW * 0.5;
    const cy = row * cellH + cellH * 0.5;

    let fontSize = baseFontSize;
    ctx.font = `600 ${fontSize}px ${fontFamilyStack}`;
    let metrics = ctx.measureText(entry.text);

    if (metrics.width > maxTextWidth) {
      fontSize = Math.max(24, Math.floor(fontSize * (maxTextWidth / metrics.width)));
      ctx.font = `600 ${fontSize}px ${fontFamilyStack}`;
      metrics = ctx.measureText(entry.text);
    }

    const ascent = metrics.actualBoundingBoxAscent ?? fontSize * 0.72;
    const descent = metrics.actualBoundingBoxDescent ?? fontSize * 0.22;
    const inkHeight = ascent + descent;

    if (inkHeight > maxInkHeight && inkHeight > 0) {
      fontSize = Math.max(22, Math.floor(fontSize * (maxInkHeight / inkHeight)));
      ctx.font = `600 ${fontSize}px ${fontFamilyStack}`;
      metrics = ctx.measureText(entry.text);
    }

    const finalAscent = metrics.actualBoundingBoxAscent ?? fontSize * 0.72;
    const finalDescent = metrics.actualBoundingBoxDescent ?? fontSize * 0.22;
    const baselineY = cy + (finalAscent - finalDescent) * 0.5;

    ctx.fillText(entry.text, cx, baselineY, maxTextWidth);

    const padX = 12;
    const measuredW = Math.min(metrics.width, maxTextWidth);
    const boxW = Math.min(cellW - 12, Math.max(52, Math.ceil(measuredW + padX * 2)));

    const x0 = cx - boxW * 0.5;
    const y0 = cy - boxH * 0.5;

    const uOffset = x0 / ATLAS_WIDTH;
    const uScale = boxW / ATLAS_WIDTH;
    // CanvasTexture.flipY = true maps canvas y=0 to v=1 and y=H to v=0
    const vOffset = 1.0 - (y0 + boxH) / ATLAS_HEIGHT;
    const vScale = boxH / ATLAS_HEIGHT;
    const aspect = boxW / boxH;

    return {
      lang: entry.lang,
      text: entry.text,
      uOffset,
      vOffset,
      uScale,
      vScale,
      aspect,
    };
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = true;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = Math.max(1, Math.min(8, maxAnisotropy || 8));
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;

  return {
    texture,
    regions,
    width: ATLAS_WIDTH,
    height: ATLAS_HEIGHT,
  };
}
