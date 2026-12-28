import { describe, expect, it } from 'vitest';
import { buildTextStyles } from '@/theme/text';
import { fontFamilyFor } from '@/theme/fonts';

describe('buildTextStyles', () => {
  it('uses tabular digits for values and not for prose', () => {
    const styles = buildTextStyles('android', false);
    expect(styles.value.fontVariant).toEqual(['tabular-nums']);
    expect(styles.balance.fontVariant).toEqual(['tabular-nums']);
    expect(styles.body.fontVariant).toBeUndefined();
  });

  it('never sets fontWeight, since each weight is its own family', () => {
    for (const style of Object.values(buildTextStyles('android', false))) {
      expect(style.fontWeight).toBeUndefined();
    }
  });

  it('steps every style up one weight when Bold Text is on', () => {
    const regular = buildTextStyles('ios', false);
    const bold = buildTextStyles('ios', true);
    expect(regular.body.fontFamily).toBe(fontFamilyFor(400, 'ios'));
    expect(bold.body.fontFamily).toBe(fontFamilyFor(500, 'ios'));
    expect(bold.title.fontFamily).toBe(regular.title.fontFamily);
  });
});
