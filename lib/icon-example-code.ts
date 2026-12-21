import { iconComponentName } from '@/lib/icon-copy';
import type { IconExample } from '@/lib/icon-examples';

const buttonClass =
  'inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#AFE67F] px-3 text-sm font-bold text-[#1D3208]';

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
      className="${buttonClass}"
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
      className="grid size-11 place-items-center rounded-xl border border-[#E5E5E3] bg-white"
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
    <a
      href="#${name}"
      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#F5F5F4] px-3 text-sm font-bold"
    >
      <${component} size={18} aria-hidden />
      ${example.label}
    </a>
  );
}`;
    case 'input': {
      const isPassword = example.title.toLowerCase().includes('password');
      if (isPassword) {
        return `'use client';

import { useState } from 'react';
${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  const [visible, setVisible] = useState(false);

  return (
    <label className="block text-sm font-bold">
      ${example.label}
      <span className="mt-2 flex min-h-11 items-center gap-2 rounded-xl border border-[#E5E5E3] bg-white px-3">
        <input
          type={visible ? 'text' : 'password'}
          defaultValue="${example.hint ?? ''}"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((value) => !value)}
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
    <label className="block text-sm font-bold">
      ${example.label}
      <span className="mt-2 flex min-h-11 items-center gap-2 rounded-xl border border-[#E5E5E3] bg-white px-3">
        <input
          placeholder="${example.hint ?? example.label}"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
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
    <div className="flex min-h-14 w-full max-w-md items-center gap-3 rounded-2xl bg-[#F5F5F4] px-3 py-2">
      <${component} size={20} aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold">${example.label}</p>
        ${example.hint ? `<p className="truncate text-xs text-[#696D6E]">${example.hint}</p>` : ''}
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
    <div className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F5F5F4] px-3 text-sm font-bold">
      <${component} size={18} aria-hidden />
      ${example.label}${example.hint ? ` · ${example.hint}` : ''}
    </div>
  );
}`;
    case 'badge':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <div className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#EDF8DF] px-2.5 text-xs font-bold text-[#2C4A0F]">
      <${component} size={14} aria-hidden />
      ${example.label}
    </div>
  );
}`;
    case 'card':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <article className="w-full max-w-sm rounded-2xl border border-[#E5E5E3] bg-white p-4">
      <${component} size={22} aria-hidden />
      <h3 className="mt-3 text-base font-bold">${example.label}</h3>
      ${example.hint ? `<p className="mt-1 text-sm text-[#696D6E]">${example.hint}</p>` : ''}
    </article>
  );
}`;
    case 'accordion':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <details className="w-full max-w-md rounded-2xl border border-[#E5E5E3] bg-white">
      <summary className="flex min-h-12 items-center justify-between gap-3 px-4 text-sm font-bold">
        ${example.label}
        <${component} size={18} aria-hidden />
      </summary>
      ${example.hint ? `<p className="border-t border-[#E5E5E3] px-4 py-3 text-sm text-[#696D6E]">${example.hint}</p>` : ''}
    </details>
  );
}`;
    case 'toggle':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <label className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#E5E5E3] bg-white px-3 text-sm font-bold">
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
    <div role="status" className="flex w-full max-w-md items-start gap-3 rounded-2xl bg-[#F7F7F5] px-3 py-3">
      <${component} size={18} aria-hidden />
      <div>
        <p className="text-sm font-bold">${example.label}</p>
        ${example.hint ? `<p className="mt-1 text-xs text-[#696D6E]">${example.hint}</p>` : ''}
      </div>
    </div>
  );
}`;
    case 'picker':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#E5E5E3] bg-white px-3 text-sm font-bold"
    >
      <${component} size={18} aria-hidden />
      ${example.label}${example.hint ? ` · ${example.hint}` : ''}
    </button>
  );
}`;
    case 'stepper':
      return `${importLine.replace(`, type ${handle}`, '')}

export function Example() {
  return (
    <div className="inline-flex min-h-11 items-center gap-3 rounded-xl border border-[#E5E5E3] bg-white px-3">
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
