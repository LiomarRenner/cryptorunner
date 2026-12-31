import { describe, expect, it } from 'vitest';
import { boldTextSource } from '@/theme/bold-text';

describe('boldTextSource', () => {
  it('uses AccessibilityInfo on iOS', () => {
    expect(boldTextSource('ios', false)).toBe('accessibility-info');
  });

  it('uses the native module on Android when it is linked', () => {
    expect(boldTextSource('android', true)).toBe('native-module');
  });

  it('reads nothing on Android without the module, as in Expo Go', () => {
    expect(boldTextSource('android', false)).toBe('none');
  });

  it('reads nothing on any other platform', () => {
    expect(boldTextSource('windows', false)).toBe('none');
  });
});
