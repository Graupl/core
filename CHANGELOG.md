# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## 1.0.0-rc.0 (2026-12-22)

### Features

* **badge:** make badges fit their content ([7f3f086](https://github.com/Graupl/core/commit/7f3f0862fa46aa3e961ec7cab1f79e1e1aba7966))
* **carousel:** add options for pauseOnFocus, resumeOnBlur, pauseOnEnter, and resumeOnLeave ([321cb3d](https://github.com/Graupl/core/commit/321cb3d290a04868f2da5220e2a043561a503470))
* **component:** add pagination ([4f3a583](https://github.com/Graupl/core/commit/4f3a5835ee54b0d31fdba5a4434a711b1aad2c1c)), references [#31](https://github.com/Graupl/core/issues/31)
* **navigation:** add accessible menu 5 support to generator ([7585989](https://github.com/Graupl/core/commit/7585989eef99eab438c290989a6f99e8060d95b8))
* **typography:** correct b and strong tag weight ([c30b881](https://github.com/Graupl/core/commit/c30b881f0638b581341ea871696d5a4ce9b201e0))

### Bug Fixes

* **carousel:** do not loop when loop is false ([3e4c87a](https://github.com/Graupl/core/commit/3e4c87a2d6955d53237d675631467b01a43bd9d0)), references [#9](https://github.com/Graupl/core/issues/9)
* **columns:** account for pixel rounding ([bc85cd4](https://github.com/Graupl/core/commit/bc85cd47057728098190d046cbe491ffe421de83))
* **tables:** fix multiple font colour and background issues with headers ([15c15e4](https://github.com/Graupl/core/commit/15c15e4eea82e28d918911f677d3da052ad55a00))
* **tooltip:** cancel expand and collapse events when delay is set to 0 ([a6f6ba5](https://github.com/Graupl/core/commit/a6f6ba5529b3db75dc474d68b0dd5a86033e75a3))

### Reverts

* Revert "chore(release): 1.0.0-beta.62" ([36d8277](https://github.com/Graupl/core/commit/36d82773aef3cd463846ee8b3169770fa6c041ef))

### Documentation

* fix license link ([3368d62](https://github.com/Graupl/core/commit/3368d62c0235ad5b46e04eee7b0316344fb62c73))
* update readme with required info ([10deea6](https://github.com/Graupl/core/commit/10deea6899625dfb666609b0a7b7c01c9188788f))

### Build System

* bump @rollup/plugin-babel from 7.2.0 to 7.2.1 ([#36](https://github.com/Graupl/core/issues/36)) ([6fde3fc](https://github.com/Graupl/core/commit/6fde3fca72e9a16384454b8695fbfc421e145af4))
* bump commitizen from 4.3.2 to 5.0.2 ([#27](https://github.com/Graupl/core/issues/27)) ([f33edcd](https://github.com/Graupl/core/commit/f33edcd528034e157dbfb8209495e6bf6bc76a63))
* bump eslint-plugin-jsdoc from 65.6.2 to 65.8.2 ([#28](https://github.com/Graupl/core/issues/28)) ([ac0ee54](https://github.com/Graupl/core/commit/ac0ee541275c478dc8dfe2ae6d78179f20d24d1f))
* bump globals from 17.14.0 to 17.15.0 ([#24](https://github.com/Graupl/core/issues/24)) ([d146b1f](https://github.com/Graupl/core/commit/d146b1fb4d3be1996542d84cc7fb23e21af6dc3c))
* bump jsdom from 31.0.1 to 31.3.0 ([#37](https://github.com/Graupl/core/issues/37)) ([a7bcbd3](https://github.com/Graupl/core/commit/a7bcbd39f70e4659afc5d4efe00a6ab7a24f3780))
* bump rolldown from 1.3.4 to 1.4.0 ([#26](https://github.com/Graupl/core/issues/26)) ([68d6af1](https://github.com/Graupl/core/commit/68d6af1d975375bb6588eb83aa0b9ba1f09a4cb9))
* bump rolldown from 1.4.0 to 1.5.0 ([#35](https://github.com/Graupl/core/issues/35)) ([8ca8a30](https://github.com/Graupl/core/commit/8ca8a30f662870dfd0e7416904a30ef4f0325506))
* bump sass from 1.108.2 to 1.109.0 ([#38](https://github.com/Graupl/core/issues/38)) ([7182aea](https://github.com/Graupl/core/commit/7182aeaeab37ff8c8bd2c6023613e37f64b7cb4c))
* bump stylelint from 18.1.0 to 18.2.0 ([#25](https://github.com/Graupl/core/issues/25)) ([8f31a54](https://github.com/Graupl/core/commit/8f31a54804167a196269999e10956f5056a9072d))
* bump vue from 3.5.46 to 3.5.47 ([#39](https://github.com/Graupl/core/issues/39)) ([e5beb5b](https://github.com/Graupl/core/commit/e5beb5bf9ee41fef54f128af1d80860f8dbcc351))
* **composer:** add information for packagist ([1538d74](https://github.com/Graupl/core/commit/1538d744f35949f08dafb1acc7c8240c4ce5fa64))
* fix proper release scripts ([ce7bf1a](https://github.com/Graupl/core/commit/ce7bf1a29caf2f95946930778ac8aefc17beef0d))
* **npm:** update dependencies ([899bfff](https://github.com/Graupl/core/commit/899bfff17c8e65b7c6bd7e3a235423cd04e649eb))
* split Graupl Core into a standalone package ([06c63e3](https://github.com/Graupl/core/commit/06c63e320c2f948e4ec90b8230864cb83a7922de))
* update dependencies and config ([#34](https://github.com/Graupl/core/issues/34)) ([2290df0](https://github.com/Graupl/core/commit/2290df0e657dcd4bf9dbc432e2d8487db0432a36))
* **vite:** remove unused options ([0fe4592](https://github.com/Graupl/core/commit/0fe45923de64a80ebaced599d42fc2b11df8d819))

### Continuous Integration

* add dependent checks ([028ec65](https://github.com/Graupl/core/commit/028ec651749974c7ad09c3435351a3a065528d07))
* fix actions ([c0ab669](https://github.com/Graupl/core/commit/c0ab669e1396792c50178b2f96d69625b8f69c6b))

## [1.0.0-beta.63](https://github.com/Graupl/core/compare/v1.0.0-beta.62...v1.0.0-beta.63) (2026-12-17)

### Bug Fixes

* **tooltip:** cancel expand and collapse events when delay is set to 0 ([a6f6ba5](https://github.com/Graupl/core/commit/a6f6ba5529b3db75dc474d68b0dd5a86033e75a3))

### Build System

* bump commitizen from 4.3.2 to 5.0.2 ([#27](https://github.com/Graupl/core/issues/27)) ([f33edcd](https://github.com/Graupl/core/commit/f33edcd528034e157dbfb8209495e6bf6bc76a63))
* bump eslint-plugin-jsdoc from 65.6.2 to 65.8.2 ([#28](https://github.com/Graupl/core/issues/28)) ([ac0ee54](https://github.com/Graupl/core/commit/ac0ee541275c478dc8dfe2ae6d78179f20d24d1f))
* bump globals from 17.14.0 to 17.15.0 ([#24](https://github.com/Graupl/core/issues/24)) ([d146b1f](https://github.com/Graupl/core/commit/d146b1fb4d3be1996542d84cc7fb23e21af6dc3c))
* bump rolldown from 1.3.4 to 1.4.0 ([#26](https://github.com/Graupl/core/issues/26)) ([68d6af1](https://github.com/Graupl/core/commit/68d6af1d975375bb6588eb83aa0b9ba1f09a4cb9))
* bump stylelint from 18.1.0 to 18.2.0 ([#25](https://github.com/Graupl/core/issues/25)) ([8f31a54](https://github.com/Graupl/core/commit/8f31a54804167a196269999e10956f5056a9072d))
* **composer:** add information for packagist ([1538d74](https://github.com/Graupl/core/commit/1538d744f35949f08dafb1acc7c8240c4ce5fa64))
* **npm:** update dependencies ([899bfff](https://github.com/Graupl/core/commit/899bfff17c8e65b7c6bd7e3a235423cd04e649eb))
* update dependencies and config ([#34](https://github.com/Graupl/core/issues/34)) ([2290df0](https://github.com/Graupl/core/commit/2290df0e657dcd4bf9dbc432e2d8487db0432a36))

## [1.0.0-beta.62](https://github.com/Graupl/core/compare/v1.0.0-beta.61...v1.0.0-beta.62) (2026-11-27)


### Features

* **badge:** make badges fit their content ([7f3f086](https://github.com/Graupl/core/commit/7f3f0862fa46aa3e961ec7cab1f79e1e1aba7966))
* **carousel:** add options for pauseOnFocus, resumeOnBlur, pauseOnEnter, and resumeOnLeave ([321cb3d](https://github.com/Graupl/core/commit/321cb3d290a04868f2da5220e2a043561a503470))
* **navigation:** add accessible menu 5 support to generator ([7585989](https://github.com/Graupl/core/commit/7585989eef99eab438c290989a6f99e8060d95b8))


### Bug Fixes

* **carousel:** do not loop when loop is false ([3e4c87a](https://github.com/Graupl/core/commit/3e4c87a2d6955d53237d675631467b01a43bd9d0)), closes [#9](https://github.com/Graupl/core/issues/9)
* **columns:** account for pixel rounding ([bc85cd4](https://github.com/Graupl/core/commit/bc85cd47057728098190d046cbe491ffe421de83))
* **tables:** fix multiple font colour and background issues with headers ([15c15e4](https://github.com/Graupl/core/commit/15c15e4eea82e28d918911f677d3da052ad55a00))


### Reverts

* Revert "chore(release): 1.0.0-beta.62" ([36d8277](https://github.com/Graupl/core/commit/36d82773aef3cd463846ee8b3169770fa6c041ef))


### Build System

* **vite:** remove unused options ([0fe4592](https://github.com/Graupl/core/commit/0fe45923de64a80ebaced599d42fc2b11df8d819))

## [1.0.0-beta.61](https://github.com/Graupl/core/compare/v1.0.0-beta.60...v1.0.0-beta.61) (2026-11-19)


### Features

* **typography:** correct b and strong tag weight ([c30b881](https://github.com/Graupl/core/commit/c30b881f0638b581341ea871696d5a4ce9b201e0))


### Documentation

* fix license link ([3368d62](https://github.com/Graupl/core/commit/3368d62c0235ad5b46e04eee7b0316344fb62c73))

## 1.0.0-beta.60 (2026-11-18)


### Documentation

* update readme with required info ([10deea6](https://github.com/Graupl/core/commit/10deea6899625dfb666609b0a7b7c01c9188788f))


### Build System

* fix proper release scripts ([ce7bf1a](https://github.com/Graupl/core/commit/ce7bf1a29caf2f95946930778ac8aefc17beef0d))
* split Graupl Core into a standalone package ([06c63e3](https://github.com/Graupl/core/commit/06c63e320c2f948e4ec90b8230864cb83a7922de))


### Continuous Integration

* add dependent checks ([028ec65](https://github.com/Graupl/core/commit/028ec651749974c7ad09c3435351a3a065528d07))
* fix actions ([c0ab669](https://github.com/Graupl/core/commit/c0ab669e1396792c50178b2f96d69625b8f69c6b))
