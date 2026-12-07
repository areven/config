// =============================================================================
// eslint-config configuration
// =============================================================================

import globals from 'globals';
import {jsFiles, tsFiles, usesJSX, usesTypeScript} from './environment';
import {eslintPresetAreven} from './preset/areven';
import {eslintPresetImport} from './preset/import';
import {eslintPresetJavaScript} from './preset/javascript';
import {eslintPresetStylistic} from './preset/stylistic';
import {eslintPresetTypeScript} from './preset/typescript';
import {eslintPresetTypeScriptD} from './preset/typescript-d';
import {isString} from './util';
import type {Linter} from 'eslint';


export const eslintConfig: Linter.Config[] = [
  {
    ignores: [
      '.build/',
      '.build.*/',
      '.cache/',
      '.dist/',
      '.expo/',
      '.git/',
      '.idea/',
      '.next/',
      '.turbo/',
      '.vercel/',
      '.vscode/',
      '.yarn/',
      'coverage/',
      'dist/',
      'node_modules/',
      'out/',
      '*.tsbuildinfo',
      '*.d.ts',
      '*.d.ts.map'
    ]
  },

  {
    linterOptions: {
      reportUnusedDisableDirectives: true
    }
  },

  {
    files: jsFiles,
    languageOptions: {
      sourceType: 'module',
      globals: {
        ...globals['shared-node-browser']
      }
    },
    plugins: {
      '@areven': require('@areven/eslint-plugin'),
      '@stylistic': require('@stylistic/eslint-plugin'),
      'import': require('eslint-plugin-import')
    },
    settings: {
      'import/parsers': {
        'espree': jsFiles
      },
      'import/resolver': {
        alias: {
          map: [
            ['#', './'],
            ['~', './']
          ],
          extensions: [
            usesTypeScript && '.ts',
            usesTypeScript && usesJSX && '.tsx',
            '.js',
            usesJSX && '.jsx',
            '.json'
          ].filter(isString)
        }
      }
    },
    rules: {
      ...eslintPresetJavaScript,
      ...eslintPresetImport,
      ...eslintPresetStylistic
    }
  },

  ...(!usesTypeScript ? [] : [{
    files: tsFiles,
    languageOptions: {
      parser: require('typescript-eslint').parser,
      parserOptions: {
        project: true
      },
      globals: {
        ...globals['shared-node-browser']
      }
    },
    plugins: {
      '@areven': require('@areven/eslint-plugin'),
      '@stylistic': require('@stylistic/eslint-plugin'),
      '@typescript-eslint': require('typescript-eslint').plugin,
      'import': require('eslint-plugin-import')
    },
    settings: {
      'import/parsers': {
        '@typescript-eslint/parser': tsFiles
      },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          bun: false
        }
      }
    },
    rules: {
      ...eslintPresetJavaScript,
      ...eslintPresetTypeScript,
      ...eslintPresetAreven,
      ...eslintPresetImport,
      ...eslintPresetStylistic
    }
  }]),

  ...(!usesTypeScript ? [] : [{
    files: ['**/*.d.ts'],
    rules: {
      ...eslintPresetTypeScriptD
    }
  }])
];
