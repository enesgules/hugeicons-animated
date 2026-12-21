import { describe, expect, it } from 'vitest';
import { PUBLIC_ICONS } from '@/lib/icon-approval';
import { iconDescription, iconMetaTitle, iconTitle } from '@/lib/icon-copy';

describe('icon page SEO', () => {
  it('keeps every icon title and meta description unique', () => {
    const titles = PUBLIC_ICONS.map(({ name }) => iconMetaTitle(name));
    const descriptions = PUBLIC_ICONS.map(({ name }) => iconDescription(name));

    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('keeps variant numbers in titles, matching production', () => {
    expect(iconTitle('arrow-down-01')).toBe('Arrow Down 01');
    expect(iconTitle('arrow-down-02')).toBe('Arrow Down 02');
    expect(iconMetaTitle('arrow-down-01')).not.toBe(iconMetaTitle('arrow-down-02'));
  });

  it('keeps meta descriptions between 140 and 160 characters', () => {
    for (const { name } of PUBLIC_ICONS) {
      const description = iconDescription(name);
      expect(description.length, `${name}: ${description}`).toBeGreaterThanOrEqual(140);
      expect(description.length, `${name}: ${description}`).toBeLessThanOrEqual(160);
      expect(Buffer.byteLength(description, 'utf8'), `${name}: ${description}`).toBeLessThanOrEqual(160);
    }
  });
});
