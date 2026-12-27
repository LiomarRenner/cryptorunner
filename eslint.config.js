// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const unicorn = require('eslint-plugin-unicorn').default;

const CLASS_MESSAGE = 'Use functions and plain objects. Classes are only allowed to extend Error.';

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'web-build/*', 'android/*', 'ios/*', '.expo/*', '.claude/*'],
  },
  {
    plugins: { unicorn },
    rules: {
      'no-restricted-syntax': [
        'error',
        { selector: 'ClassDeclaration:not([superClass.name=/Error$/])', message: CLASS_MESSAGE },
        { selector: 'ClassExpression', message: CLASS_MESSAGE },
      ],
      // Error subclasses end in "Error" and set this.name to the class name.
      'unicorn/custom-error-definition': 'error',
    },
  },
]);
