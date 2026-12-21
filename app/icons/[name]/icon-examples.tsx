'use client';

import { useRef, useState } from 'react';
import { CopySnippet } from '@/app/_components/copy-snippet';
import { PUBLIC_ICONS } from '@/lib/icon-approval';
import { exampleCode } from '@/lib/icon-example-code';
import { examplesFor, type IconExample } from '@/lib/icon-examples';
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
import type { AnimatedIconHandle } from '@/lib/use-icon-animation';

type IconComponent = (typeof PUBLIC_ICONS)[number]['Icon'];

function HoverIcon({
  Icon,
  size,
}: {
  Icon: IconComponent;
  size: number;
}) {
  const ref = useRef<AnimatedIconHandle | null>(null);
  return (
    <div
      className="inline-grid shrink-0 place-items-center"
      onPointerEnter={() => ref.current?.startAnimation()}
      onPointerLeave={() => ref.current?.stopAnimation()}
    >
      <Icon
        size={size}
        aria-hidden
        ref={ref as never}
      />
    </div>
  );
}

function ExamplePreview({
  Icon,
  example,
}: {
  Icon: IconComponent;
  example: IconExample;
}) {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(true);
  const [qty, setQty] = useState(Number(example.hint) || 2);
  const [passwordVisible, setPasswordVisible] = useState(
    example.title.toLowerCase().includes('hide')
  );
  const [fieldValue, setFieldValue] = useState(example.hint ?? '');
  const iconRef = useRef<AnimatedIconHandle | null>(null);

  const play = () => iconRef.current?.startAnimation();
  const stop = () => iconRef.current?.stopAnimation();

  switch (example.kind) {
    case 'button':
    case 'media':
    case 'menu':
      return (
        <button
          type="button"
          onPointerEnter={play}
          onPointerLeave={stop}
          onFocus={play}
          onBlur={stop}
          className={EXAMPLE_BUTTON_CLASS}
        >
          <Icon size={18} aria-hidden ref={iconRef as never} />
          <span className="truncate">{example.label}</span>
        </button>
      );
    case 'iconButton':
      return (
        <button
          type="button"
          aria-label={example.label}
          onPointerEnter={play}
          onPointerLeave={stop}
          onFocus={play}
          onBlur={stop}
          className={EXAMPLE_ICON_BUTTON_CLASS}
        >
          <Icon size={20} aria-hidden ref={iconRef as never} />
        </button>
      );
    case 'nav':
      return (
        <a
          href="#examples"
          onPointerEnter={play}
          onPointerLeave={stop}
          onFocus={play}
          onBlur={stop}
          className={EXAMPLE_NAV_CLASS}
        >
          <Icon size={18} aria-hidden ref={iconRef as never} />
          {example.label}
        </a>
      );
    case 'input': {
      const isPassword = example.title.toLowerCase().includes('password');
      return (
        <label className={EXAMPLE_LABEL_CLASS}>
          {example.label}
          <span className={EXAMPLE_FIELD_CLASS}>
            <input
              type={isPassword && !passwordVisible ? 'password' : 'text'}
              value={fieldValue}
              onChange={(event) => setFieldValue(event.target.value)}
              className={EXAMPLE_INPUT_CLASS}
            />
            {isPassword ? (
              <button
                type="button"
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                onClick={() => {
                  setPasswordVisible((value) => !value);
                  play();
                }}
                onPointerEnter={play}
                onPointerLeave={stop}
                className={EXAMPLE_PASSWORD_TOGGLE_CLASS}
              >
                <Icon size={18} aria-hidden ref={iconRef as never} />
              </button>
            ) : (
              <HoverIcon Icon={Icon} size={18} />
            )}
          </span>
        </label>
      );
    }
    case 'row':
      return (
        <div
          onPointerEnter={play}
          onPointerLeave={stop}
          className={EXAMPLE_ROW_CLASS}
        >
          <Icon size={20} aria-hidden ref={iconRef as never} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{example.label}</p>
            {example.hint ? (
              <p className="truncate text-xs font-medium text-[#696D6E]">{example.hint}</p>
            ) : null}
            {example.progress != null ? (
              <div
                className="mt-2 h-1.5 overflow-hidden rounded-full bg-white"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={example.progress}
                aria-label={example.hint ?? example.label}
              >
                <div
                  className="h-full rounded-full bg-[#79BD3E]"
                  style={{ width: `${example.progress}%` }}
                />
              </div>
            ) : null}
          </div>
        </div>
      );
    case 'status':
      return (
        <div
          onPointerEnter={play}
          onPointerLeave={stop}
          className={EXAMPLE_STATUS_CLASS}
        >
          <Icon size={18} aria-hidden ref={iconRef as never} />
          <span className="truncate">
            {example.label}
            {example.hint ? ` · ${example.hint}` : ''}
          </span>
        </div>
      );
    case 'badge':
      return (
        <div
          onPointerEnter={play}
          onPointerLeave={stop}
          className={EXAMPLE_BADGE_CLASS}
        >
          <Icon size={14} aria-hidden ref={iconRef as never} />
          {example.label}
        </div>
      );
    case 'card':
      return (
        <article
          onPointerEnter={play}
          onPointerLeave={stop}
          className={EXAMPLE_CARD_CLASS}
        >
          <Icon size={22} aria-hidden ref={iconRef as never} />
          <h3 className="mt-3 text-base font-bold">{example.label}</h3>
          {example.hint ? (
            <p className="mt-1 text-sm font-medium text-[#696D6E]">{example.hint}</p>
          ) : null}
        </article>
      );
    case 'accordion':
      return (
        <div className={EXAMPLE_ACCORDION_CLASS}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => {
              setOpen((value) => !value);
              play();
            }}
            onPointerEnter={play}
            onPointerLeave={stop}
            className="flex min-h-12 w-full items-center justify-between gap-3 px-4 text-left text-sm font-bold"
          >
            {example.label}
            <Icon size={18} aria-hidden ref={iconRef as never} />
          </button>
          {open && example.hint ? (
            <p className="border-t border-[#E5E5E3] px-4 py-3 text-sm font-medium text-[#696D6E]">
              {example.hint}
            </p>
          ) : null}
        </div>
      );
    case 'toggle':
      return (
        <button
          type="button"
          aria-pressed={on}
          onClick={() => {
            setOn((value) => !value);
            play();
          }}
          onPointerEnter={play}
          onPointerLeave={stop}
          className={`${EXAMPLE_BUTTON_CLASS} ${on ? 'bg-[#EDF8DF]' : ''}`}
        >
          <Icon size={18} aria-hidden ref={iconRef as never} />
          {example.label}
        </button>
      );
    case 'banner':
      return (
        <div
          onPointerEnter={play}
          onPointerLeave={stop}
          className={EXAMPLE_BANNER_CLASS}
        >
          <Icon size={18} aria-hidden ref={iconRef as never} />
          <div className="min-w-0">
            <p className="text-sm font-bold">{example.label}</p>
            {example.hint ? (
              <p className="mt-1 text-xs font-medium text-[#696D6E]">{example.hint}</p>
            ) : null}
          </div>
        </div>
      );
    case 'picker':
      return (
        <button
          type="button"
          onPointerEnter={play}
          onPointerLeave={stop}
          className={EXAMPLE_BUTTON_CLASS}
        >
          <Icon size={18} aria-hidden ref={iconRef as never} />
          <span className="truncate">
            {example.label}
            {example.hint ? ` · ${example.hint}` : ''}
          </span>
        </button>
      );
    case 'stepper':
      return (
        <div className={EXAMPLE_STEPPER_CLASS}>
          <span className="text-sm font-bold">{example.label}</span>
          <button
            type="button"
            aria-label={`Decrease ${example.label}`}
            onClick={() => {
              setQty((value) => Math.max(1, value - 1));
              play();
            }}
            onPointerEnter={play}
            onPointerLeave={stop}
            className="grid size-8 place-items-center rounded-lg bg-[#F5F5F4]"
          >
            <Icon size={16} aria-hidden ref={iconRef as never} />
          </button>
          <span className="w-4 text-center text-sm font-bold tabular-nums">{qty}</span>
        </div>
      );
  }
}

export function IconExamples({ name }: { name: string }) {
  const icon = PUBLIC_ICONS.find((item) => item.name === name);
  if (!icon) return null;
  const examples = examplesFor(name);

  return (
    <section id="examples" aria-labelledby="examples-heading" className="mt-16">
      <h2 id="examples-heading" className="text-2xl font-bold tracking-[-0.02em]">
        Examples
      </h2>
      <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-[#777C74]">
        Live UI patterns for this icon. Hover a control to play the animation, then copy the snippet.
      </p>
      <ul className="mt-6 grid gap-4">
        {examples.map((example) => (
          <li
            key={`${example.kind}-${example.title}`}
            className="min-w-0 rounded-3xl border border-[#E5E5E3] bg-white p-4 sm:p-5"
          >
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#9DA19B]">
              {example.title}
            </p>
            <div className="mt-4 grid min-w-0 gap-4 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:items-start">
              <div className="grid min-h-24 min-w-0 place-items-start rounded-2xl bg-[#F7F7F5] p-4">
                <ExamplePreview Icon={icon.Icon} example={example} />
              </div>
              <CopySnippet code={exampleCode(name, example)} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
