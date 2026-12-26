import { describe, expect, it } from 'vitest';
import { themes } from './themes';

describe('themes', () => {
  it('keeps the token groups the screens read', () => {
    for (const group of ['colors', 'series', 'spacing', 'fontSize', 'shape']) {
      expect(themes).toHaveProperty(group);
    }
  });

  it('no longer ships the unused typography token', () => {
    expect(themes).not.toHaveProperty('typography');
  });
});
