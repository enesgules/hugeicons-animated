import { iconComponentName } from '@/lib/icon-copy';
import {
  EXAMPLE_ACCORDION_CLASS,
  EXAMPLE_BADGE_CLASS,
  EXAMPLE_BANNER_CLASS,
  EXAMPLE_BUTTON_CLASS,
  EXAMPLE_CARD_CLASS,
  EXAMPLE_FIELD_CLASS,
  EXAMPLE_ICON_BUTTON_CLASS,
  EXAMPLE_INPUT_CLASS,
  EXAMPLE_LABEL_CLASS,
  EXAMPLE_NAV_CLASS,
  EXAMPLE_PASSWORD_TOGGLE_CLASS,
  EXAMPLE_ROW_CLASS,
  EXAMPLE_STATUS_CLASS,
  EXAMPLE_STEPPER_CLASS,
} from '@/lib/example-styles';
import type { IconExample } from '@/lib/icon-examples';

export function exampleCode(name: string, example: IconExample) {
  const component = iconComponentName(name);
  const handle = `${component}Handle`;
  const importLine = `import { ${component}, type ${handle} } from '@/components/ui/${name}';`;
  const reactImport = `import { useRef } from 'react';`;

  switch (example.kind) {
    case 'button':
    case 'media':
    case 'menu':
      return `'use client';

${reactImport}
${importLine}

export function Example() {
  const iconRef = useRef<${handle}>(null);

  return (
    <button
      type="button"
      className="${EXAMPLE_BUTTON_CLASS}"
      onPointerEnter={() => iconRef.current?.startAnimation()}
      onPointerLeave={() => iconRef.current?.stopAnimation()}
      onFocus={() => iconRef.current?.startAnimation()}
      onBlur={() => iconRef.current?.stopAnimation()}
    >
      <${component} ref={iconRef} size={18} aria-hidden />
      ${example.label}
    </button>
  );
}`;
    case 'iconButton':
      return `'use client';

${reactImport}
${importLine}

export function Example() {
  const iconRef = useRef<${handle}>(null);

  return (
    <button
      type="button"
      aria-label="${example.label}"
      className="${EXAMPLE_ICON_BUTTON_CLASS}"
      onPointerEnter={() => iconRef.current?.startAnimation()}
      onPointerLeave={() => iconRef.current?.stopAnimation()}
    >
      <${component} ref={iconRef} size={20} aria-hidden />
    </button>
  );
}`;
    case 'nav':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <a href="#${name}" className="${EXAMPLE_NAV_CLASS}">
      <${component} size={18} aria-hidden />
      ${example.label}
    </a>
  );
}`;
    case 'input': {
      const isPassword = example.title.toLowerCase().includes('password');
      const startsVisible = example.title.toLowerCase().includes('hide');
      if (isPassword) {
        return `'use client';

import { useState } from 'react';
${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  const [visible, setVisible] = useState(${startsVisible});
  const [value, setValue] = useState('${example.hint ?? ''}');

  return (
    <label className="${EXAMPLE_LABEL_CLASS}">
      ${example.label}
      <span className="${EXAMPLE_FIELD_CLASS}">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="${EXAMPLE_INPUT_CLASS}"
        />
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="${EXAMPLE_PASSWORD_TOGGLE_CLASS}"
          onClick={() => setVisible((current) => !current)}
        >
          <${component} size={18} aria-hidden />
        </button>
      </span>
    </label>
  );
}`;
      }
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <label className="${EXAMPLE_LABEL_CLASS}">
      ${example.label}
      <span className="${EXAMPLE_FIELD_CLASS}">
        <input
          placeholder="${example.hint ?? example.label}"
          className="${EXAMPLE_INPUT_CLASS}"
        />
        <${component} size={18} aria-hidden />
      </span>
    </label>
  );
}`;
    }
    case 'row':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <div className="${EXAMPLE_ROW_CLASS}">
      <${component} size={20} aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">${example.label}</p>
        ${example.hint ? `<p className="truncate text-xs font-medium text-[#696D6E]">${example.hint}</p>` : ''}
        ${
          example.progress != null
            ? `<div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
          <div className="h-full rounded-full bg-[#79BD3E]" style={{ width: '${example.progress}%' }} />
        </div>`
            : ''
        }
      </div>
    </div>
  );
}`;
    case 'status':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <div className="${EXAMPLE_STATUS_CLASS}">
      <${component} size={18} aria-hidden />
      ${example.label}${example.hint ? ` · ${example.hint}` : ''}
    </div>
  );
}`;
    case 'badge':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <div className="${EXAMPLE_BADGE_CLASS}">
      <${component} size={14} aria-hidden />
      ${example.label}
    </div>
  );
}`;
    case 'card':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <article className="${EXAMPLE_CARD_CLASS}">
      <${component} size={22} aria-hidden />
      <h3 className="mt-3 text-base font-bold">${example.label}</h3>
      ${example.hint ? `<p className="mt-1 text-sm font-medium text-[#696D6E]">${example.hint}</p>` : ''}
    </article>
  );
}`;
    case 'accordion':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <details className="${EXAMPLE_ACCORDION_CLASS}">
      <summary className="flex min-h-12 items-center justify-between gap-3 px-4 text-sm font-bold">
        ${example.label}
        <${component} size={18} aria-hidden />
      </summary>
      ${example.hint ? `<p className="border-t border-[#E5E5E3] px-4 py-3 text-sm font-medium text-[#696D6E]">${example.hint}</p>` : ''}
    </details>
  );
}`;
    case 'toggle':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <label className="${EXAMPLE_BUTTON_CLASS}">
      <${component} size={18} aria-hidden />
      ${example.label}
      <input type="checkbox" defaultChecked />
    </label>
  );
}`;
    case 'banner':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <div role="status" className="${EXAMPLE_BANNER_CLASS}">
      <${component} size={18} aria-hidden />
      <div>
        <p className="text-sm font-bold">${example.label}</p>
        ${example.hint ? `<p className="mt-1 text-xs font-medium text-[#696D6E]">${example.hint}</p>` : ''}
      </div>
    </div>
  );
}`;
    case 'picker':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <button type="button" className="${EXAMPLE_BUTTON_CLASS}">
      <${component} size={18} aria-hidden />
      ${example.label}${example.hint ? ` · ${example.hint}` : ''}
    </button>
  );
}`;
    case 'stepper':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <div className="${EXAMPLE_STEPPER_CLASS}">
      <span className="text-sm font-bold">${example.label}</span>
      <button type="button" aria-label="Decrease" className="grid size-8 place-items-center rounded-lg bg-[#F5F5F4]">
        <${component} size={16} aria-hidden />
      </button>
      <span className="w-4 text-center text-sm font-bold">${example.hint ?? '1'}</span>
    </div>
  );
}`;
  }
}
