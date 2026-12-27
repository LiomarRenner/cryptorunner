// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const unicorn = require('eslint-plugin-unicorn').default;

const CLASS_MESSAGE = 'Use functions and plain objects. Classes are only allowed to extend Error.';

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'android/*', 'ios/*', '.expo/*', '.claude/*'],
  },
  {
    plugins: { unicorn },
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: 'ClassDeclaration:not([superClass.name=/Error$/])', message: CLASS_MESSAGE },
        { selector: 'ClassExpression', message: CLASS_MESSAGE },
      ],
      'unicorn/custom-error-definition': 'error', // Error subclasses set name and forward options
    },
  },
]);
