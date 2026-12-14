import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  { ignores: ['build', 'scraper'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.vitest },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      // Mirror CRA's previous settings to avoid noise from unused callback args
      'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
    },
  },
  // runs in the service worker scope; the build fills in the placeholders
  {
    files: ['src/serviceWorker/**/*.js'],
    languageOptions: { globals: { ...globals.serviceworker, __SHELL__: 'readonly', __SPRITES__: 'readonly' } },
  },
  {
    files: ['vite/**/*.js'],
    languageOptions: { globals: globals.node },
  },
];
