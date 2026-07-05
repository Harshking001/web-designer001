import { motion } from 'framer-motion';
import { ANIMATION_PRESETS } from '../utils/animations';

export default function ElementRenderer({ element, selected, onMouseDown, onDoubleClick, editable }) {
  const preset = ANIMATION_PRESETS[element.animation];
  const isButton = element.type === 'button';

  const baseStyle = {
    position: 'absolute',
    left: element.x,
    top: element.y,
    width: element.width,
    height: element.height,
    background:
      element.type === 'image'
        ? `url(https://picsum.photos/seed/${element.imageSeed}/${element.width}/${element.height}) center/cover`
        : element.style.background,
    color: element.style.color,
    fontSize: element.style.fontSize,
    fontWeight: element.style.fontWeight,
    borderRadius: element.style.borderRadius,
    display: element.type === 'image' ? 'block' : 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: 8,
    border: selected ? '2px solid var(--accent)' : '2px solid transparent',
    outline: selected ? '2px solid rgba(255,107,74,0.25)' : 'none',
    outlineOffset: 2,
    cursor: editable ? 'grab' : 'default',
    userSelect: 'none',
    whiteSpace: 'pre-line',
    boxShadow: element.type === 'container' ? '0 6px 20px rgba(30,23,40,0.08)' : 'none',
  };

  const Tag = isButton ? motion.button : motion.div;

  return (
    <Tag
      style={baseStyle}
      onMouseDown={onMouseDown}
      onDoubleClick={onDoubleClick}
      initial={preset ? preset.initial : false}
      animate={preset ? preset.animate : false}
      transition={preset ? preset.transition : undefined}
      whileHover={editable ? { scale: 1.01 } : undefined}
    >
      {element.type !== 'image' ? element.content : null}
    </Tag>
  );
}
