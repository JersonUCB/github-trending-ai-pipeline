import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

export default [
    { 
        ignores: ['**/dist', '**/test', 'eslint.config.mjs', 'storage/**'] 
    },
    prettier,
    {
        files: ['**/*.ts'],
        languageOptions: {
            parser: tsParser,
            globals: {
                ...globals.node,
                ...globals.jest,
            },
        },
        rules: {
            'no-console': 0,
            'no-unused-vars': 'warn',
        },
    },
];
