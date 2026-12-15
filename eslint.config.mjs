import {defineConfig, globalIgnores} from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      'no-console': ['error', {allow: ['warn', 'error']}],
      'prefer-const': 'error',
      'react/jsx-curly-brace-presence': [
        'error',
        {props: 'never', children: 'never'},
      ],
    },
  },
  globalIgnores([
    '.next/**',
    '.claude/**',
    'out/**',
    'build/**',
    'coverage/**',
    'public/**',
    'next-env.d.ts',
  ]),
]);
