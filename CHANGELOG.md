# Changelog

All notable changes are documented here. The project follows Semantic Versioning and publishes
stable releases under npm's `latest` distribution tag.

## [Unreleased]

## [1.0.12] - 2026-12-29

### Security

- Update development dependencies to remove vulnerable cross-spawn, minimatch, semver,
  postcss-selector-parser, css-what and domutils versions. Runtime dependencies remain empty.
- Refresh the pinned GitHub Actions for Node.js, Pages and CodeQL.

### Added

- Added the verified iOS 27.3 beta 2 v2 build mapping `24C5049f`.
- Added stable iOS and iPadOS builds `21H472`, `22H401`, `23H226`, `23H250`, `24C69`, and `24C101`.
- Added the 27.3 beta 3 and release candidate builds `24C5058a` and `24C65`, and both 27.4
  beta 1 builds `24D5036h` and `24D5036l`.

## [1.0.11] - 2026-11-23

### Security

- Scope TypeDoc to non-vulnerable minimatch 6.2.3 and compatible brace-expansion 2.1.8
  to resolve GHSA-g3hv-75wg-m249 while preserving its required `matchOne` API.

### Added

- Added verified OS builds `22H390`, `23H131`, `24B156`, `24B8156`, and `24B91034`.
- Added the verified iOS 27.3 beta 1 build mapping `24C5037i`.
- Added the verified iPad mini (A20 Pro) identifiers `iPad19,1` and `iPad19,2`, and iOS build
  mappings `22H390`, `23H131`, and `24C5049d`.

## [1.0.10] - 2026-10-29

### Added

- Added the verified iPhone identifier `iPhone19,4` for iPhone Duo.
- Added verified iOS and iPadOS build mappings for `22H384`, `23H128`, `24B119`,
  `24B120`, `24B8120`, `24B91016`, and `24B91020`.

### Fixed

- Run documentation and verification tooling on the pinned Node.js 24.19.0 and npm 11.19.0
  toolchain while preserving the package runtime minimum of Node.js 22.14.0.
- Update locked development dependencies and pinned CodeQL actions to restore security checks.

## [1.0.9] - 2026-10-22

### Added

- Added the verified iOS 26.7.2 release-candidate build `23H127` and iOS 27.2 release-candidate
  build `24B115`.

### Changed

- Refreshed the verified test and GitHub Actions toolchain. The runtime API remains unchanged
  from `1.0.8`.

### Security

- Updated vulnerable transitive development dependencies to patched releases.

## [1.0.8] - 2026-10-17

### Added

- Added the verified iOS 27.2 beta 4 build mapping `24B5110a`.

## [1.0.7] - 2026-10-08

### Added

- Added the verified iOS 26.7.1 build mapping `23H30`.
- Added the verified iOS 27.2 beta 3 build mapping `24B5099f`.

### Changed

- Refreshed the verified documentation and development toolchain. The runtime API remains
  unchanged from `1.0.6`.

### Security

- Updated vulnerable transitive documentation dependencies to patched releases and pinned
  `postcss-nested` to 8.0.1.

## [1.0.6] - 2026-09-28

### Changed

- Refreshed the verified development toolchain and GitHub Actions dependencies. The runtime API
  and device/OS catalog are unchanged from `1.0.5`.

### Security

- Added property-based fuzz tests for the public device and OS lookup and formatting APIs,
  including arbitrary Unicode, malformed values, and long untrusted strings.
- Earned and documented the OpenSSF Best Practices passing badge.
- Refreshed the temporary packed-consumer lockfile from the exact release tarball and the
  repository's locked runtime dependency tree before its offline `npm ci` smoke test.
- Published the portable provenance bundle with the release assets.

## [1.0.5] - 2026-09-23

### Added

- Verified and added iOS/iPadOS build mappings for the `24A427`, `24A8428`, `24B5084k`, and
  `24B5089g` AppleDB firmware records, including iOS 27.0 hardware builds and iOS 27.2 beta
  builds.

### Security

- Pinned the clean-consumer smoke-test dependency tree with a dedicated lockfile and `npm ci`
  in both CI and the release workflow.

## [1.0.4] - 2026-09-21

### Changed

- Refreshed the verified documentation toolchain with Starlight 0.42.1, Astro 7.3.3, and
  Prettier 3.9.8. The runtime API and device/OS catalog are unchanged from `1.0.3`.

### Security

- Updated the pinned Codecov Action to 7.1.1 and the pinned CodeQL Action to 4.38.1.

## [1.0.3] - 2026-09-16

### Added

- Verified and added `iPhone19,2` (`iPhone 18 Pro`) and `iPhone19,3`/`iPhone19,7`
  (`iPhone 18 Pro Max`) device mappings from AppleDB records cross-validated against IPSW.me.
- Verified and added iOS/iPadOS build mappings for 18.7.10, 26.6, 26.6.1, 26.6.2, 26.7, and
  27.0 preview/release builds from AppleDB's published firmware records.

### Fixed

- Replaced ambiguous Wikipedia hardware-string discovery with structured AppleDB device mappings
  cross-validated against IPSW.me, and made each new candidate set start a fresh Copilot task.
- Restored automated iOS and iPadOS build discovery with a structured firmware source and made
  source-health checks validate parsed records instead of URL-encoded HTML fragments.
- Made missing, expired, or rejected Copilot assignment credentials fail visibly after the
  discovery issue is created instead of silently completing without a pull request.

## [1.0.2] - 2026-09-14

### Changed

- Refreshed the verified documentation and catalog-maintenance toolchain with Astro 7.3.2,
  ESLint 10.10.0, `typedoc-plugin-frontmatter` 1.3.2, and `typescript-eslint` 8.70.0. The runtime
  API and catalog are unchanged from `1.0.1`.

### Security

- Updated the pinned CodeQL Action to 4.38.0 and its default CodeQL bundle to 2.27.0.
- Adopted Astro 7.3.2's stricter escaping for dynamic MDX `<script>` and `<style>` content.

## [1.0.1] - 2026-09-13

### Changed

- Improved the documentation layout, restored GitHub Pages deployment, standardized live npm,
  CI, security, coverage, deployment, OpenSSF, and license badges, and corrected license and
  trademark wording.
- Refreshed the verified documentation and catalog-maintenance toolchain. The runtime API and
  catalog are unchanged from `1.0.0`.

### Security

- Added a second human CODEOWNER and conventional commit and pull-request title enforcement.
- Added keyless Sigstore signatures and verification bundles for every GitHub Release asset, in
  addition to the existing checksum, CycloneDX SBOM, GitHub artifact attestation, and npm
  provenance.

## [1.0.0] - 2026-08-28

### Added

- Stable `getDevice` and `getDeviceModelName` hardware lookup API.
- Stable discriminated `getOsVersion` and presentation-focused `formatOsVersion` API.
- Historical and current iPhone/iPad model and iOS/iPadOS build catalogs extracted from the UDID
  Tools website.
- Explicit stable, beta, release-candidate, and Rapid Security Response metadata.
- Offline catalog integrity tests, documentation, issue forms, and weekly catalog discovery.
- Hardened CI, security scanning, supply-chain attestations, and dual-registry release automation.

[unreleased]: https://github.com/udid-tools/device-info/compare/v1.0.12...HEAD
[1.0.12]: https://github.com/udid-tools/device-info/compare/v1.0.11...v1.0.12
[1.0.11]: https://github.com/udid-tools/device-info/compare/v1.0.10...v1.0.11
[1.0.10]: https://github.com/udid-tools/device-info/compare/v1.0.9...v1.0.10
[1.0.9]: https://github.com/udid-tools/device-info/compare/v1.0.8...v1.0.9
[1.0.8]: https://github.com/udid-tools/device-info/compare/v1.0.7...v1.0.8
[1.0.7]: https://github.com/udid-tools/device-info/compare/v1.0.6...v1.0.7
[1.0.6]: https://github.com/udid-tools/device-info/compare/v1.0.5...v1.0.6
[1.0.5]: https://github.com/udid-tools/device-info/compare/v1.0.4...v1.0.5
[1.0.4]: https://github.com/udid-tools/device-info/compare/v1.0.3...v1.0.4
[1.0.3]: https://github.com/udid-tools/device-info/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/udid-tools/device-info/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/udid-tools/device-info/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/udid-tools/device-info/releases/tag/v1.0.0
