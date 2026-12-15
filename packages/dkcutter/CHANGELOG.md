# dkcutter

## 7.1.0

### Minor Changes

- [`fcd03cb`](https://github.com/ncontiero/dkcutter/commit/fcd03cbcb85dd9fdd99024853dd73c23bb934614) - feat: ship `dkcutter` agent skill with the npm package

### Patch Changes

- [`5417e33`](https://github.com/ncontiero/dkcutter/commit/5417e33a008e26b2172194e825d1919b22f17e80) - refactor: use zod `.validate()` for template URL check

## 7.0.2

### Patch Changes

- [`85bfe6b`](https://github.com/ncontiero/dkcutter/commit/85bfe6bcc9be42e1973a891c0a057f8209746b73) - fix: stop HTML-escaping `dkcutter.json` values, prompt texts and file names, and validate derived values after rendering
  
  - Values derived in `dkcutter.json`, prompt messages/choices, `dkcutter.add`/`dkcutter.update` and rendered file or directory names are no longer HTML-escaped, so apostrophes, ampersands and angle brackets are kept as typed. File contents keep autoescaping.
  - Derived defaults (e.g. `"{{ projectName|lower }}"`) are now validated against `validateRegex` and `choices` after being rendered. Previously they were skipped, or checked as raw text when the expression used characters such as `/` or `[`, which always failed with `--default`.
  - Invalid context values now throw `ValidationError` (with `zodError`) instead of a plain `ZodError`.

## 7.0.1

### Patch Changes

- [`de17a35`](https://github.com/ncontiero/dkcutter/commit/de17a35deefcaa62d484e7549db4d0ec46ac17cb) - fix: use resolved tsx module URL for hook execution

- [`99c0a86`](https://github.com/ncontiero/dkcutter/commit/99c0a86a7326289d42a2b5c7fcad4ea6e05b1d1b) - chore(deps): update tsdown to v0.23.0

## 7.0.0

### Major Changes

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`e9cf458`](https://github.com/ncontiero/dkcutter/commit/e9cf458a89c25b307d6c54519a3ba8c7df7efb98) - feat!: v7 release and migration guide

  Version 7 introduces several major architectural improvements, including programmatic error handling, updated dependencies, and the removal of deprecated features.

  Please read the full [v7 Migration Guide](https://dkcutter.ncontiero.com/guide/start/v7-migration-guide) for detailed instructions on how to update your templates, hooks, and programmatic usage.

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`3d54b62`](https://github.com/ncontiero/dkcutter/commit/3d54b62235684ba7be20401526dfe1596e285264) - feat!: throw errors programmatically instead of swallowing them

  This change allows developers to catch and handle errors when using the `dkcutter` function programmatically.

  ```ts
  import { dkcutter, DKCutterError } from "dkcutter";

  try {
    await dkcutter({ template: "invalid-template" });
  } catch (error) {
    if (error instanceof DKCutterError) {
      console.error("Project generation failed:", error.message);
    }
  }
  ```

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`ced5238`](https://github.com/ncontiero/dkcutter/commit/ced523844bbabc0f90f178fea07a8f793ff9cae7) - feat!: remove deprecated hook dependencies

  Removed the following previously deprecated libraries from the runtime hook context:

  - `colorette` (use `ansis` instead)
  - `commander` (use `cac` instead)
  - `picospinner` (use `@clack/prompts` instead)
  - `prompts` (use `@clack/prompts` instead)

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`436511f`](https://github.com/ncontiero/dkcutter/commit/436511fc0d8523f0e6669736c97f02b1a51f0963) - feat!: remove deprecated `spinner` utility and rename `clackSpinner` to `spinner`

  The old `spinner` utility classes (`Spinner` and `SpinnerWrapper`) have been entirely removed in favor of the `@clack/prompts` based spinner.
  The utility previously available as `clackSpinner` has been renamed to `spinner`.

  If you were previously using `clackSpinner`:

  ```diff
  - import { clackSpinner } from "dkcutter/utils"
  + import { spinner } from "dkcutter/utils"

  - clackSpinner.start("Processing...")
  + spinner.start("Processing...")
  ```

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`007b4d4`](https://github.com/ncontiero/dkcutter/commit/007b4d4a70e17cb97d02787dfd5471d5b9bd9472) - feat!: remove deprecated `--init` flag

  The `--init` CLI flag was deprecated in v6 and has been completely removed in v7.
  To initialize a base DKCutter template, please use the dedicated `init` command instead:

  ```bash
  dkcutter init
  ```

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`d8f41b5`](https://github.com/ncontiero/dkcutter/commit/d8f41b5f8e25fc5587dd6ab682116d0ef63fcad0) - feat!: remove synchronous filesystem utilities

  To enforce a performant, async-first architectural pattern in `dkcutter`, the synchronous filesystem utility functions have been completely removed. Node.js' `fsSync` calls can block the main thread and degrade CLI responsiveness.

  Removed functions:

  - `readJsonFileSync` (use `await readJsonFile()` instead)
  - `getPackageInfoSync` (use `await getPackageInfo()` instead)

  If you were importing these from `dkcutter/utils` in your programmatic scripts or hooks, please migrate to their Promise-based counterparts.

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`ebe196c`](https://github.com/ncontiero/dkcutter/commit/ebe196c2ba65a9004dd886b9788ff776f7354cff) - feat!: throw `PromptCancelledError` on interactive prompt cancellation

  When the user aborts an interactive prompt (e.g. by pressing `Ctrl+C`), `dkcutter` will now throw a `PromptCancelledError` instead of forcefully exiting the process via `process.exit(1)`.
  This allows consumers using `dkcutter` programmatically to elegantly catch and handle user cancellations without having the Node.js process terminated abruptly.

### Minor Changes

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`2d5b734`](https://github.com/ncontiero/dkcutter/commit/2d5b7343f8466cb603722baaa02b103a0958fc40) - feat: add `zodError` support to `TemplateError` using new `DKCutterZodError` base class

  This change refactors `ConfigError` and `TemplateError` to extend a new abstract base class called `DKCutterZodError`. This allows both configuration and template validation errors to consistently capture and expose `ZodError` instances for programmatic usage and formatted CLI error logging.

### Patch Changes

- [#911](https://github.com/ncontiero/dkcutter/pull/911) [`521721a`](https://github.com/ncontiero/dkcutter/commit/521721aa231a45c4e99dfe5c700086267b6ce58b) - chore(deps): remove `type-fest` dependency

  Replaced the `PackageJson` type imported from `type-fest` with an internal type definition.

## 6.2.0

### Minor Changes

- [`4fb7325`](https://github.com/ncontiero/dkcutter/commit/4fb7325e01ebe7036e5d60361562a460dcf5fb6c) - feat: add custom error classes for better error handling

  - Added specific error classes: `ConfigError`, `EngineError`, `TemplateError`, `HookExecutionError`, `RenderError`, and `ValidationError`
  - Improved `ConfigError` to include the original `ZodError` for easier debugging
  - Documented error handling behavior for programmatic usage, noting that these errors will be propagated to the caller in the next major release

- [`178fedc`](https://github.com/ncontiero/dkcutter/commit/178fedc47394634c270fcf68966cbe4b7e279e52) - feat: add `ignore` and `copyWithoutRender` to config

  - Introduces two new properties in `_dkcutter` config to ignore files or copy them without rendering, utilizing `tinyglobby` for pattern matching.

- [`c01dbde`](https://github.com/ncontiero/dkcutter/commit/c01dbdef61bb8400af03e5739cf9bd32b010cf92) - feat(cli): add `init` command and deprecate `--init` option

  - The `--init` option is now deprecated and will be removed in the next major version (v7). Users are advised to transition to the new `init` command to bootstrap base templates.

- [`9266b73`](https://github.com/ncontiero/dkcutter/commit/9266b738707d5e77d5ff2634756751604a17382e) - feat: change `dkcutterConfigSchema` to be a loose object

  - Changed `z.object` to `z.looseObject` in `dkcutterConfigSchema` and its nested schemas (like `engines`). This prevents configuration validation errors when future versions of DKCutter introduce new options, ensuring better forward compatibility for templates.

- [`0928df1`](https://github.com/ncontiero/dkcutter/commit/0928df1c391c626a7c1e1d5055dc71ba15918dd9) - feat: add engine version validation for node and bun

- [`c32d811`](https://github.com/ncontiero/dkcutter/commit/c32d811b9bf441360f3f6b661218d80caad241a1) - feat: add template-specific DKCutter engine version configuration

### Patch Changes

- [`67f3047`](https://github.com/ncontiero/dkcutter/commit/67f304779c516c3eda17e6c896dd9aa4aa41ba6e) - docs: update spinner deprecation notices for upcoming v7 release

  - Added a `@deprecated` doc-string to `clackSpinner` indicating it will be renamed to `spinner` in the next major version (v7).
  - Updated the existing deprecated `spinner` utilities doc-strings to clarify they will be replaced by the renamed `clackSpinner`.
  - Updated the internal utilities documentation (`utils.md`) to reflect this upcoming change.

- [`20c92d2`](https://github.com/ncontiero/dkcutter/commit/20c92d286629274f5208a25d22d7ba42dee06e25) - chore: centralize intro messaging and improve template download feedback

## 6.1.4

### Patch Changes

- [`5a85086`](https://github.com/ncontiero/dkcutter/commit/5a850867a6701dec8fa68617142ad231ac0fb773) - chore(cli): unify completion messaging via central spinner output

- [`5d1ad02`](https://github.com/ncontiero/dkcutter/commit/5d1ad02453eda7e69924750ad1bbc7e4fd7359fe) - fix: preserve original string values for numeric-looking CLI options

## 6.1.3

### Patch Changes

- [`2b0aedc`](https://github.com/ncontiero/dkcutter/commit/2b0aedc0e5be372ae944ce8ef49b92a26a6dd812) - fix: ensure hooks run with tsx via node runtime

## 6.1.2

### Patch Changes

- [`577e026`](https://github.com/ncontiero/dkcutter/commit/577e0266efcd9d120d04603f86b2bbc4c9d70b37) - refactor(utils): extract `PackageInfo` interface for package metadata helpers

- [`5722329`](https://github.com/ncontiero/dkcutter/commit/572232926116c94314569e65d57de5743328634d) - fix: allow numeric values in context schema

- [`42e85fb`](https://github.com/ncontiero/dkcutter/commit/42e85fb7109263d7b19637c6e297340b3993ec95) - fix: align validation refinement keys with error property

## 6.1.1

### Patch Changes

- [`3ad8309`](https://github.com/ncontiero/dkcutter/commit/3ad8309a6bbbc2f59c4f9b46aeda86a6f5e6bcc1) - fix: improve typings and exports in dkcutter utilities

## 6.1.0

### Minor Changes

- [`d0de0e9`](https://github.com/ncontiero/dkcutter/commit/d0de0e9b45f90608d257f5d29e23ddaa991e26a1) - refactor: deprecate `colorette` and `commander`

  - Restored `colorette` and `commander` to `package.json` dependencies to ensure backward compatibility for existing templates that rely on them in their hooks.
  - Both libraries are now officially deprecated and will be removed in the next major version (v7). Users are encouraged to migrate to `ansis` and `cac` respectively.

- [`3aa56cb`](https://github.com/ncontiero/dkcutter/commit/3aa56cb2e3a1f691a8fbb2b94c190c5783e24f26) - refactor: replace `prompts` and `picospinner` to use `@clack/prompts`

  - `prompts` and `picospinner` remain installed for backward compatibility in templates using them in hooks, but are officially deprecated and will be removed in v7.

### Patch Changes

- [`30efa54`](https://github.com/ncontiero/dkcutter/commit/30efa54e6593e91b69a8583d5f9a83585a29141a) - chore: skip templating for binary files during structure rendering

- [`f320cef`](https://github.com/ncontiero/dkcutter/commit/f320cef50ab507818ed15271d03174db1915e6bb) - chore: remove global process error handlers from entrypoint

- [`d1b3c01`](https://github.com/ncontiero/dkcutter/commit/d1b3c0142371a2725f0906a097ad7ea69a7fd125) - chore: improve schema validation error handling

- [`b37a959`](https://github.com/ncontiero/dkcutter/commit/b37a959cbed2cd5a75b88a61b218cbc9db452757) - refactor: replace `commander` with `cac`

- [`6338126`](https://github.com/ncontiero/dkcutter/commit/633812674fec9eb3d847716fb1e7c32452f081d4) - refactor: replace `colorette` with `ansis`

- [`777676b`](https://github.com/ncontiero/dkcutter/commit/777676b723200fdffc164fcdffd43161a4788ecc) - refactor: consolidate context update logic in renderer

- [`3884282`](https://github.com/ncontiero/dkcutter/commit/38842825bd94a407f526ecf2e2a19d5379968411) - refactor: add cause to thrown errors in `structureRender` to preserve stack traces

- [`6059fb1`](https://github.com/ncontiero/dkcutter/commit/6059fb10ae14dce2535dad1bb6084c849e8d5c18) - fix: add error handling around template file rendering

## 6.0.2

### Patch Changes

- [`ad8a384`](https://github.com/ncontiero/dkcutter/commit/ad8a38435abc595cd3a9e5109aad2b0b0624fab4) - fix(context): correctly apply transformed values to merged context

## 6.0.1

### Patch Changes

- [#878](https://github.com/ncontiero/dkcutter/pull/878) [`cfd2e3b`](https://github.com/ncontiero/dkcutter/commit/cfd2e3bdbb22c0da2597f7435dae20c0c64f56ff) - chore(deps): update commander to v15

## 6.0.0

### Major Changes

- [`82c8fbe`](https://github.com/ncontiero/dkcutter/commit/82c8fbe3f613de876b9e3d3bdacf0e758aac0cdb) - refactor!: remove `which` dependency

  - `which` is no longer provided at hooks runtime. If you were using `which` in your hooks to detect executables, you can verify if a command exists by running it with a `--version` flag using `tinyexec` instead.

- [`089a3ee`](https://github.com/ncontiero/dkcutter/commit/089a3ee511408c0c0ebbbda9fd5f71a056dc5073) - refactor!: replace `cosmiconfig` with `lilconfig`

  - If you use `cosmiconfig` in your hooks, you should now use `lilconfig` instead, as `cosmiconfig` is no longer provided.

- [`86f7eb8`](https://github.com/ncontiero/dkcutter/commit/86f7eb87f0cc6d7185dbdba058c6b1e5de699142) - refactor!: replace `execa` with `tinyexec`

  - If you use `execa` in your hooks, you should now use `tinyexec` instead, as `execa` is no longer provided.

- [`9df9b1c`](https://github.com/ncontiero/dkcutter/commit/9df9b1cbd61b146021f9ab5f710294b9d9aada88) - chore(deps)!: require Node.js 22.3.0 or higher

- [`737184f`](https://github.com/ncontiero/dkcutter/commit/737184fc9456d8d477e4dcaa894fad2365aca72d) - refactor!: replace `ora` with `picospinner`

  - If you use `ora` in your hooks, you should now use `picospinner` instead, as `ora` is no longer provided.

- [`3781b2a`](https://github.com/ncontiero/dkcutter/commit/3781b2a096cbee93f8039a62e69d3e88ab912ffc) - refactor!: replace `fs-extra` with `fs/promises`

  - If you use `fs-extra` in your hooks, you should now use `fs` or `fs/promises` instead, as `fs-extra` is no longer provided.

### Minor Changes

- [`1657b4f`](https://github.com/ncontiero/dkcutter/commit/1657b4f59d76096aa0431c056d460a71e0d839f7) - feat(utils): add JSON file helpers and async package info utilities

- [`a7cc411`](https://github.com/ncontiero/dkcutter/commit/a7cc4111429daac707cff8bc11ae8ff054cffbf0) - feat: expose shared utils entrypoint

  - This allows users to import internal utilities like `logger`, `spinner` directly from `dkcutter/utils`.

- [`cbea1e7`](https://github.com/ncontiero/dkcutter/commit/cbea1e7f95bf5995a4048f55396bbc441cace73e) - feat(utils): add cross-device safe rename helper

### Patch Changes

- [`d9147e5`](https://github.com/ncontiero/dkcutter/commit/d9147e5d19982eb1545be542784fa774c6da4720) - fix: stop the CLI spinner to render/get the context

- [`9761d14`](https://github.com/ncontiero/dkcutter/commit/9761d1457702f6836d7cb6118944abd8c827586d) - refactor: consolidate config types and centralize file ignore patterns

- [`4caf1a9`](https://github.com/ncontiero/dkcutter/commit/4caf1a9fe143addf6b710dc5b74e1b89386abf62) - fix(hooks): ensure deterministic sequential rendering for hooks

- [`c0cf9b1`](https://github.com/ncontiero/dkcutter/commit/c0cf9b103fb41a5912f08785d2baa9a818644873) - refactor: improve type safety and CLI options types

- [`813a925`](https://github.com/ncontiero/dkcutter/commit/813a92521f99b9da5b1b66f6b0831db518f60ea9) - fix: add `throwOnError` when executing the hooks

- [`2374616`](https://github.com/ncontiero/dkcutter/commit/23746161746ee96b344e2681a247cf2f8a0da965) - feat(renderer): support boolean conversion when updating dkcutter context

- [`739d8e7`](https://github.com/ncontiero/dkcutter/commit/739d8e7ea7a49cca4e87d55e08362de09ee24ae8) - chore(deps): update deps

- [`2c1f3dd`](https://github.com/ncontiero/dkcutter/commit/2c1f3dd9f979987fa4be298ad4446745767abfee) - fix: reliably locate template root folder to avoid targeting hidden files

- [`d7ba93a`](https://github.com/ncontiero/dkcutter/commit/d7ba93aab7926aa9023d18961a8877706b7ec7a6) - chore: expands ignored file patterns to include common binary/font/archive/media/document types

- [`5e0e443`](https://github.com/ncontiero/dkcutter/commit/5e0e443ab57f1562f8e07b4124b1c8cf6c3f2b8b) - chore: improve spinner usage and hook logging in dkcutter workflow

- [`63d99f5`](https://github.com/ncontiero/dkcutter/commit/63d99f5884d3ed140065ecf3220b522a22a5df26) - refactor: extract helper functions for prompting, template setup, and structure rendering

- [`531ac38`](https://github.com/ncontiero/dkcutter/commit/531ac38388b55c18a3fa2c3eab696b5109491561) - chore: improve error handling and cleanup during project generation

## 5.0.7

### Patch Changes

- [`35eb096`](https://github.com/ncontiero/dkcutter/commit/35eb096862c5748b42e5e498ee54d28906222d61) - chore: switch build tooling to tsdown and update module exports

## 5.0.6

### Patch Changes

- [`69e13a1`](https://github.com/ncontiero/dkcutter/commit/69e13a124bb32c6f9ad2fcf8deb0385d4ff3984e) - ci(release): use OpenID Connect (OIDC) for Trusted publishing

## 5.0.5

### Patch Changes

- [`6cd74a5`](https://github.com/ncontiero/dkcutter/commit/6cd74a5b7ce0be546b1c205f27bde069ae73bc34) - fix: ensure private context keys are ordered last in final context

## 5.0.4

### Patch Changes

- [`5214cb2`](https://github.com/ncontiero/dkcutter/commit/5214cb25bb6f4285112a7a29917aaf5390041db7) - fix: remove lowercasing of multiselect choices in context schema

## 5.0.3

### Patch Changes

- [`2ed374d`](https://github.com/ncontiero/dkcutter/commit/2ed374d088109a5b463598ad05be42f53cd2498b) - refactor: add robust template URL validation

- [`b6c9cdf`](https://github.com/ncontiero/dkcutter/commit/b6c9cdf52ac2e88e64b458130dc46ac3eb95acce) - fix: ensure template validation only occurs for remote templates

- [`0927486`](https://github.com/ncontiero/dkcutter/commit/09274860f032711d5144197357460ef42bc1d8c0) - refactor: improve config normalization, context handling, and validation logic

## 5.0.2

### Patch Changes

- [#654](https://github.com/ncontiero/dkcutter/pull/654) [`b0933d9`](https://github.com/ncontiero/dkcutter/commit/b0933d9ae753eae133233fe981ac045e800cb6e7) - chore(deps): update ora to v9

- [#655](https://github.com/ncontiero/dkcutter/pull/655) [`eee9391`](https://github.com/ncontiero/dkcutter/commit/eee9391e70deab1e623fb4b35d5562e63c4e478d) - chore(deps): update type-fest to v5

## 5.0.1

### Patch Changes

- [#606](https://github.com/ncontiero/dkcutter/pull/606) [`246f0b1`](https://github.com/ncontiero/dkcutter/commit/246f0b19275ffa02803bcc962713c3b39955214a) - chore(deps): update zod to v4

## 5.0.0

### Major Changes

- [`da9706e`](https://github.com/ncontiero/dkcutter/commit/da9706ee51e48d883cfe51dc83d314675f524fe5) - chore!: drop support for node 18

### Patch Changes

- [#548](https://github.com/ncontiero/dkcutter/pull/548) [`799c480`](https://github.com/ncontiero/dkcutter/commit/799c48055d4bf00f1f7ac8d45b35e0c9de9b0381) - chore(deps): update commander to v14

## 4.6.0

### Minor Changes

- [`3541e68`](https://github.com/ncontiero/dkcutter/commit/3541e6890f8d5401e4a09130f86bdc085f0f49f8) - feat: add `--init` option to create a base template

### Patch Changes

- [`dbf60d1`](https://github.com/ncontiero/dkcutter/commit/dbf60d1fd683e72b9bdb213d5c72de40fa7ad083) - fix: handle with projects that have no hooks

## 4.5.4

### Patch Changes

- [`637a31e`](https://github.com/ncontiero/dkcutter/commit/637a31e63ea482931da7c5019c89f7782e000df9) - refactor: update github username and docs domain

## 4.5.3

### Patch Changes

- [`2c6fd6b`](https://github.com/dkshs/dkcutter/commit/2c6fd6b8a5b0a27d31b189e49be7e6b9a9103839) - fix: add original file permissions when copying or writing

## 4.5.2

### Patch Changes

- [`15b0a3c`](https://github.com/dkshs/dkcutter/commit/15b0a3c8768b52e56457965c996b2d6365dd7bfa) - fix(docs): add readme

## 4.5.1

### Patch Changes

- [`660654f`](https://github.com/dkshs/dkcutter/commit/660654f4d678d216b18101862048062ccaa2a637) - fix: update documentation url in jsdoc

- [`bb79fe7`](https://github.com/dkshs/dkcutter/commit/bb79fe7b2f39e7686cb8a808e1ff4f737567ad1d) - chore: add `bugs`, `homepage` and update `author` in `package.json`
  - No significant changes.
