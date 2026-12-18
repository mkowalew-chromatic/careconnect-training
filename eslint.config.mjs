import { fixupPluginRules } from '@eslint/compat';
import js from '@eslint/js';
import ts from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';
import a11y from 'eslint-plugin-jsx-a11y-x';
import nx from '@nx/eslint-plugin';
import security from 'eslint-plugin-security';

const web = ['design-system', 'api-client', 'types'];
const allowed = {
  ehr: web,
  portal: web,
  'portal-mobile': ['design-system-native', 'api-client', 'types'],
  api: ['types'],
  'api-client': ['types'],
  'design-system': ['design-tokens'],
  'design-system-native': ['design-tokens'],
  types: [],
  'design-tokens': [],
};
export default [
  {
    ignores: [
      '**/dist/**',
      '**/storybook-static/**',
      '**/data/**',
      '**/.expo/**',
      '.nx/**',
      '.husky/**',
      '**/storybook.requires.ts',
    ],
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: {
        process: 'readonly',
        console: 'readonly',
        require: 'readonly',
        module: 'readonly',
        __dirname: 'readonly',
        URL: 'readonly',
      },
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { parser: ts.parser },
    plugins: { '@typescript-eslint': ts.plugin, '@nx': nx },
    rules: {
      ...ts.configs.eslintRecommended?.overrides?.[0]?.rules,
      'no-undef': 'off',
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' },
      ],
      '@nx/enforce-module-boundaries': [
        'error',
        {
          allow: ['../../scripts/vite-chart-manual-chunks'],
          depConstraints: Object.entries(allowed).map(([name, deps]) => ({
            sourceTag: 'project:' + name,
            onlyDependOnLibsWithTags: deps.map((d) => 'project:' + d),
          })),
        },
      ],
    },
  },
  {
    files: ['apps/*/src/**/*.{ts,tsx}', 'packages/*/src/**/*.{ts,tsx}', 'apps/portal-mobile/app/**/*.tsx'],
    languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } },
    rules: {
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-for-in-array': 'error',
      '@typescript-eslint/no-misused-spread': 'error',
    },
  },
  {
    files: ['**/*.tsx'],
    plugins: { 'react-hooks': hooks },
    rules: { 'react-hooks/rules-of-hooks': 'error', 'react-hooks/exhaustive-deps': 'warn' },
  },
  {
    files: ['apps/{ehr,portal}/**/*.tsx', 'packages/design-system/**/*.tsx'],
    plugins: { a11y },
    rules: {
      'a11y/alt-text': 'error',
      'a11y/aria-props': 'error',
      'a11y/aria-role': 'error',
      'a11y/anchor-has-content': 'error',
      'a11y/no-access-key': 'error',
    },
  },
  {
    files: ['apps/api/**/*.ts', 'scripts/**/*.mjs'],
    plugins: { security: fixupPluginRules(security) },
    rules: {
      'security/detect-eval-with-expression': 'error',
      'security/detect-child-process': 'error',
      'security/detect-unsafe-regex': 'error',
      'security/detect-non-literal-regexp': 'warn',
      'security/detect-buffer-noassert': 'error',
    },
  },
];
