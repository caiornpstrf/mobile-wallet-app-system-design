import eslint from '@eslint/js';
import { fixupPluginRules } from '@eslint/compat';
import _import from 'eslint-plugin-import';
import _prettier from 'eslint-plugin-prettier';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['./__tests__/**'],
  },
  {
    files: ['./App.tsx', './src/**/*.ts', './src/**/*.tsx'],
    plugins: {
      import: fixupPluginRules(_import),
      prettier: fixupPluginRules(_prettier),
    },
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended],
    rules: {
      quotes: ['error', 'single'],
      'jsx-quotes': ['error', 'prefer-single'],
      'max-len': [
        'error',
        {
          code: 100,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
        },
      ],
      'no-empty': ['error', { allowEmptyCatch: true }],
      'import/order': [
        'error',
        {
          pathGroups: [
            {
              pattern: 'react',
              group: 'external',
              position: 'before',
            },
            {
              pattern: 'react-native',
              group: 'external',
              position: 'before',
            },
          ],
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          pathGroupsExcludedImportTypes: ['react', 'react-native'],
          'newlines-between': 'always',
        },
      ],
      'prettier/prettier': 'error',
    },
  },
);
