# @areven/eslint-config

## 3.7.2

### Patch Changes

- e260bd0: Ignored temporary build directories used during atomic workspace builds

## 3.7.1

### Patch Changes

- 7b95966: Upgraded package dependencies and adopted stylistic 6 indentation for multiline property values

## 3.7.0

### Minor Changes

- 157d863: Added support for typescript 6.x

### Patch Changes

- Updated dependencies [157d863]
  - @areven/eslint-plugin@2.3.0

## 3.6.2

### Patch Changes

- 35235a7: Disabled the faulty 'import/extensions' rule

## 3.6.1

### Patch Changes

- 494e0b9: Updated the 'import/order' rule to recognize #/\* imports

## 3.6.0

### Minor Changes

- 97787e5: Added an auto-fixable 'import-line-breaks' rule

### Patch Changes

- Updated dependencies [97787e5]
  - @areven/eslint-plugin@2.2.0

## 3.5.3

### Patch Changes

- d8b7db9: Updated the 'import-order' rule to support #/\* absolute imports
- Updated dependencies [d8b7db9]
  - @areven/eslint-plugin@2.1.2

## 3.5.2

### Patch Changes

- 76c673e: Updated import resolver to support #/\* absolute paths

## 3.5.1

### Patch Changes

- 583717f: Disabled the redundant 'no-undef' rule for typescript targets
- 5daf369: The 'file-header' rule no longer applies to executable files
- Updated dependencies [5daf369]
  - @areven/eslint-plugin@2.1.1

## 3.5.0

### Minor Changes

- 0126316: Improved the global `ignores` list

### Patch Changes

- Updated dependencies [2196f58]
- Updated dependencies [faf3e1e]
  - @areven/eslint-plugin@2.1.0

## 3.4.0

### Minor Changes

- 0b9e414: Upgraded package dependencies

## 3.3.0

### Minor Changes

- 1703ea2: Adjusted how sibling imports with explicit extensions are sorted

## 3.2.0

### Minor Changes

- 4af0570: Improved handling of \*.d.ts files

## 3.1.0

### Minor Changes

- 81c9fee: Fixed invalid sorting of @\*/\*\* imports

### Patch Changes

- 81af8c1: Implemented minor stylistic fixes
- Updated dependencies [81af8c1]
  - @areven/eslint-plugin@2.0.3

## 3.0.2

### Patch Changes

- 8eef350: Added package readme.md
- Updated dependencies [8eef350]
  - @areven/eslint-plugin@2.0.2

## 3.0.1

### Patch Changes

- c34cf60: Generated npm provenance statements for the package
- Updated dependencies [c34cf60]
  - @areven/eslint-plugin@2.0.1

## 3.0.0

### Major Changes

- b09398d: Implemented the custom areven/file-header rule

### Patch Changes

- Updated dependencies [b09398d]
  - @areven/eslint-plugin@2.0.0

## 2.2.0

### Minor Changes

- 5292073: Extended the list of recognized extensions by the import/extensions rule

## 2.1.0

### Minor Changes

- a9ba113: Added support for more file extensions

## 2.0.0

### Major Changes

- 0d17859: Disabled alphabetical sorting of exports

## 1.0.0

### Major Changes

- 91e74d0: Published the first major release

### Patch Changes

- Updated dependencies [91e74d0]
  - @areven/eslint-plugin@1.0.0

## 0.11.0

### Minor Changes

- 07521b3: Fixed invalid import/order configuration

## 0.10.0

### Minor Changes

- 15b0217: Adjusted the import preset

## 0.9.0

### Minor Changes

- 1f3aced: Switched to using the typescript resolver for imports

## 0.8.0

### Minor Changes

- 0bbdc85: Added support for import rules in the base eslint config
- f02a10f: Adjusted the import preset

## 0.7.0

### Minor Changes

- 64058a3: Tweaked the presets

## 0.6.0

### Minor Changes

- 0ea420b: Added shared list of globals to the default eslint config
- 29c97a7: Tweaked the presets

## 0.5.0

### Minor Changes

- a53e519: Tweaked the presets

## 0.4.0

### Minor Changes

- 32544dd: Migrated to the @stylistic/eslint-plugin package

## 0.3.1

### Patch Changes

- e7cb860: Fixed the invalid plugin list

## 0.3.0

### Minor Changes

- a354513: Updated the config to use the external @areven/eslint-plugin for custom rules

## 0.2.0

### Minor Changes

- dc0cf1b: Forced cjs output due to lack of proper esm support by eslint

## 0.1.0

### Minor Changes

- 326d04f: Published the package to NPM
