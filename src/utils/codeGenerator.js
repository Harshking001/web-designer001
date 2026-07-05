import { ANIMATION_PRESETS, stringifyMotionProps } from './animations';

function styleObjectToString(styleObj, indent = '        ') {
  const lines = Object.entries(styleObj).map(([k, v]) => {
    const value = typeof v === 'string' ? `"${v}"` : v;
    return `${indent}  ${k}: ${value},`;
  });
  return `{\n${lines.join('\n')}\n${indent}}`;
}

function elementBaseStyle(el) {
  const style = {
    position: 'absolute',
    left: el.x,
    top: el.y,
    width: el.width,
    height: el.height,
    background: el.style.background,
    color: el.style.color,
    fontSize: el.style.fontSize,
    fontWeight: el.style.fontWeight,
    borderRadius: el.style.borderRadius,
  };
  if (el.type === 'text' || el.type === 'button' || el.type === 'shape' || el.type === 'container') {
    style.display = 'flex';
    style.alignItems = 'center';
    style.justifyContent = 'center';
    style.textAlign = 'center';
    style.padding = '8px';
  }
  if (el.type === 'button') {
    style.border = 'none';
    style.cursor = 'pointer';
  }
  if (el.type === 'image') {
    style.backgroundSize = 'cover';
    style.backgroundPosition = 'center';
    style.backgroundImage = `url(https://picsum.photos/seed/${el.imageSeed}/${el.width}/${el.height})`;
  }
  return style;
}

function renderElementJSX(el, useMotion) {
  const style = elementBaseStyle(el);
  const styleStr = styleObjectToString(style);
  const tag = el.type === 'button' ? 'button' : 'div';
  const preset = ANIMATION_PRESETS[el.animation];
  const hasMotion = useMotion && preset;

  let openTag;
  if (hasMotion) {
    const { initial, animate, transition } = stringifyMotionProps(preset);
    openTag =
      `      <motion.${tag}\n` +
      `        key="${el.id}"\n` +
      `        initial={${initial}}\n` +
      `        animate={${animate}}\n` +
      `        transition={${transition}}\n` +
      `        style={${styleStr}}\n` +
      `      >`;
  } else {
    openTag = `      <${tag} key="${el.id}" style={${styleStr}}>`;
  }
  const closeTag = hasMotion ? `      </motion.${tag}>` : `      </${tag}>`;

  const content = el.type === 'image' ? '' : `\n        ${el.content || ''}\n      `;
  return `${openTag}${content}${closeTag}`;
}

export function generateCode(elements, projectName = 'Exported') {
  const componentName = (projectName || 'Exported').replace(/[^a-zA-Z0-9]/g, '') || 'Exported';
  const usesMotion = elements.some((el) => el.animation && el.animation !== 'none');

  const body = elements.map((el) => renderElementJSX(el, usesMotion)).join('\n');

  const imports = usesMotion ? `import { motion } from "framer-motion";\n\n` : '';

  return `${imports}export default function ${componentName}Page() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "600px",
        background: "#FAF9F6",
        overflow: "hidden",
      }}
    >
${body || '      {/* Drag components onto the canvas to see them here */}'}
    </div>
  );
}
`;
}
