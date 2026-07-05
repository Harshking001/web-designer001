// Shared animation presets. Used both to drive live framer-motion previews
// in the Workspace canvas, and to generate matching, ready-to-paste code.

export const ANIMATION_PRESETS = {
  none: null,
  fadeIn: {
    label: 'Fade in',
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6 },
  },
  slideUp: {
    label: 'Slide up',
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' },
  },
  zoomIn: {
    label: 'Zoom in',
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  bounce: {
    label: 'Bounce in',
    initial: { opacity: 0, y: -24 },
    animate: { opacity: 1, y: 0 },
    transition: { type: 'spring', bounce: 0.55, duration: 0.9 },
  },
};

export const ANIMATION_OPTIONS = Object.entries(ANIMATION_PRESETS).map(([id, preset]) => ({
  id,
  label: id === 'none' ? 'None' : preset.label,
}));

// Turns a preset's motion props into a readable JS object literal string,
// for embedding inside generated code.
export function stringifyMotionProps(preset) {
  const fmt = (obj) => JSON.stringify(obj).replace(/"([a-zA-Z0-9_]+)":/g, '$1:');
  return {
    initial: fmt(preset.initial),
    animate: fmt(preset.animate),
    transition: fmt(preset.transition),
  };
}
