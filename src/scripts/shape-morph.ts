import { LOADER_SEQUENCE, lobedRadii, pathFromRadii } from '@/lib/shapes';

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

const readMs = (element: Element, property: string) => {
  const value = getComputedStyle(element).getPropertyValue(property).trim();
  return value.endsWith('ms') ? parseFloat(value) : parseFloat(value) * 1000;
};

/**
 * Holds each shape of the sequence, then drifts into the next while the whole shape turns slowly.
 * `data-shape-morph="2"` starts at the third shape, so several shapes on one page stay out of step.
 * Its clock only runs while the shape is on screen, so a shape scrolled back into view carries on
 * from where it stopped instead of jumping, and shapes out of sight cost nothing.
 */
export function startShapeMorph(path: SVGPathElement) {
  const holdMs = readMs(path, '--loader-hold');
  const morphMs = readMs(path, '--loader-morph');
  const turnMs = readMs(path, '--duration-ambient');
  const shapes = LOADER_SEQUENCE.map((spec) => lobedRadii(spec));
  const offset = Number(path.dataset.shapeMorph) || 0;

  let visible = true;
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(path);

  let elapsed = 0;
  let last: number | null = null;
  const frame = (now: number) => {
    requestAnimationFrame(frame);
    // Capped, so a long gap (a background tab) doesn't skip ahead either
    if (visible && last !== null) elapsed += Math.min(now - last, 100);
    last = now;
    if (!visible) return;

    const cycle = Math.floor(elapsed / holdMs);
    const eased = easeInOutCubic(Math.min(1, (elapsed % holdMs) / morphMs));
    // The first cycle starts on the shape the server rendered, so it has nothing to morph from
    const from = shapes[(offset + Math.max(0, cycle - 1)) % shapes.length];
    const to = shapes[(offset + cycle) % shapes.length];

    path.setAttribute('d', pathFromRadii(to.map((r, i) => from[i] + (r - from[i]) * eased)));
    path.setAttribute('transform', `rotate(${(((elapsed / turnMs) * 360) % 360).toFixed(2)} 50 50)`);
  };
  requestAnimationFrame(frame);
}
