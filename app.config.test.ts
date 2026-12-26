import { describe, expect, it } from 'vitest';
import appConfig from './app.json';

describe('app.json', () => {
  it('uses the lowercase repository name as the Expo slug', () => {
    expect(appConfig.expo.slug).toBe('cryptorunner');
  });
});
