import { describe, expect, it } from 'vitest';
import appConfig from '../app.json';
import { themes } from './themes';

describe('themes', () => {
  it('exposes only the token groups the app uses', () => {
    expect(Object.keys(themes).sort()).toEqual(
      ['colors', 'fontSize', 'series', 'shape', 'spacing'].sort(),
    );
  });
});

describe('app config', () => {
  it('uses the lowercase repository name as the Expo slug', () => {
    expect(appConfig.expo.slug).toBe('cryptorunner');
    expect(appConfig.expo.name).toBe('Cryptorunner');
  });
});
