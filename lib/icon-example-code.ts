import { iconComponentName } from '@/lib/icon-copy';
import type { IconExample } from '@/lib/icon-examples';

export function exampleCode(name: string, example: IconExample) {
  const component = iconComponentName(name);
  const importLine = `import { ${component} } from '@/components/ui/${name}';`;

  switch (example.kind) {
    case 'button':
      return `${importLine}

export function Example() {
  return (
    <button type="button">
      <${component} size={18} aria-hidden />
      ${example.label}
    </button>
  );
}`;
    case 'iconButton':
      return `${importLine}

export function Example() {
  return (
    <button type="button" aria-label="${example.label}">
      <${component} size={20} aria-hidden />
    </button>
  );
}`;
    case 'nav':
      return `${importLine}

export function Example() {
  return (
    <a href="#${name}">
      <${component} size={18} aria-hidden />
      ${example.label}
    </a>
  );
}`;
    case 'input':
      return `${importLine}

export function Example() {
  return (
    <label>
      ${example.label}
      <span>
        <${component} size={18} aria-hidden />
        <input placeholder="${example.hint ?? example.label}" />
      </span>
    </label>
  );
}`;
    case 'row':
      return `${importLine}

export function Example() {
  return (
    <div>
      <${component} size={20} aria-hidden />
      <div>
        <p>${example.label}</p>
        ${example.hint ? `<p>${example.hint}</p>` : ''}
      </div>
    </div>
  );
}`;
    case 'status':
      return `${importLine}

export function Example() {
  return (
    <p>
      <${component} size={18} aria-hidden />
      ${example.label}${example.hint ? ` · ${example.hint}` : ''}
    </p>
  );
}`;
    case 'badge':
      return `${importLine}

export function Example() {
  return (
    <span>
      <${component} size={14} aria-hidden />
      ${example.label}
    </span>
  );
}`;
    case 'card':
      return `${importLine}

export function Example() {
  return (
    <article>
      <${component} size={22} aria-hidden />
      <h3>${example.label}</h3>
      ${example.hint ? `<p>${example.hint}</p>` : ''}
    </article>
  );
}`;
    case 'menu':
      return `${importLine}

export function Example() {
  return (
    <button type="button">
      <${component} size={18} aria-hidden />
      ${example.label}
    </button>
  );
}`;
    case 'accordion':
      return `${importLine}

export function Example() {
  return (
    <details>
      <summary>
        ${example.label}
        <${component} size={18} aria-hidden />
      </summary>
      ${example.hint ? `<p>${example.hint}</p>` : ''}
    </details>
  );
}`;
    case 'toggle':
      return `${importLine}

export function Example() {
  return (
    <label>
      <${component} size={18} aria-hidden />
      ${example.label}
      <input type="checkbox" defaultChecked />
    </label>
  );
}`;
    case 'banner':
      return `${importLine}

export function Example() {
  return (
    <div role="status">
      <${component} size={18} aria-hidden />
      <p>${example.label}</p>
      ${example.hint ? `<p>${example.hint}</p>` : ''}
    </div>
  );
}`;
    case 'picker':
      return `${importLine}

export function Example() {
  return (
    <button type="button">
      <${component} size={18} aria-hidden />
      ${example.label}: ${example.hint ?? example.label}
    </button>
  );
}`;
    case 'stepper':
      return `${importLine}

export function Example() {
  return (
    <div>
      <span>${example.label}</span>
      <button type="button" aria-label="Decrease">
        <${component} size={16} aria-hidden />
      </button>
      <span>${example.hint ?? '1'}</span>
    </div>
  );
}`;
    case 'media':
      return `${importLine}

export function Example() {
  return (
    <button type="button">
      <${component} size={20} aria-hidden />
      ${example.label}
    </button>
  );
}`;
  }
}
