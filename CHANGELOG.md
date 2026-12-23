# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## 1.0.0 (2026-12-23)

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

### Documentation

* fix license link ([3368d62](https://github.com/Graupl/core/commit/3368d62c0235ad5b46e04eee7b0316344fb62c73))
* **pagination:** clean up wording on some variables ([48d7688](https://github.com/Graupl/core/commit/48d76887260019d467a5a605e6ba52f4df1791d8))
* remove reference to beta ([e7d7b05](https://github.com/Graupl/core/commit/e7d7b05c9095dd31b2aad3c28aa09e897d4845bb))
* update readme with required info ([10deea6](https://github.com/Graupl/core/commit/10deea6899625dfb666609b0a7b7c01c9188788f))

### Build System

* bump @rollup/plugin-babel from 7.2.0 to 7.2.1 ([#36](https://github.com/Graupl/core/issues/36)) ([6fde3fc](https://github.com/Graupl/core/commit/6fde3fca72e9a16384454b8695fbfc421e145af4))
* bump actions/cache from 4 to 6 ([#47](https://github.com/Graupl/core/issues/47)) ([3deb60f](https://github.com/Graupl/core/commit/3deb60fca143b307c407099f7e5d929b3d4f51b1))
* bump actions/checkout from 4 to 7 ([#48](https://github.com/Graupl/core/issues/48)) ([80be8ed](https://github.com/Graupl/core/commit/80be8edf827b3a2191e6e324e675109660e69101))
* bump actions/setup-node from 4 to 7 ([#50](https://github.com/Graupl/core/issues/50)) ([201f534](https://github.com/Graupl/core/commit/201f5345580a4a7d85ff72300a2d255307f153c4))
* bump actions/upload-artifact from 4 to 7 ([#45](https://github.com/Graupl/core/issues/45)) ([89f56fc](https://github.com/Graupl/core/commit/89f56fc943740275ba21d3b6cdbc6c971d415b68))
* bump commit-and-tag-version from 13.6.0 to 13.6.1 ([#46](https://github.com/Graupl/core/issues/46)) ([1d110da](https://github.com/Graupl/core/commit/1d110da9c82e2bba05b7d7e6c181450e07c0fab9))
* bump commitizen from 4.3.2 to 5.0.2 ([#27](https://github.com/Graupl/core/issues/27)) ([f33edcd](https://github.com/Graupl/core/commit/f33edcd528034e157dbfb8209495e6bf6bc76a63))
* bump cz-conventional-changelog from 3.3.0 to 6.1.3 ([#54](https://github.com/Graupl/core/issues/54)) ([034bcfa](https://github.com/Graupl/core/commit/034bcfaf952d52edb2730a100bfc79910c3f7ee3))
* bump eslint-config-prettier from 10.1.9 to 10.2.0 ([#53](https://github.com/Graupl/core/issues/53)) ([19fcc0f](https://github.com/Graupl/core/commit/19fcc0f0dd20a440396571c6b5ff1fbdeb9aacb2))
* bump eslint-plugin-jsdoc from 65.6.2 to 65.8.2 ([#28](https://github.com/Graupl/core/issues/28)) ([ac0ee54](https://github.com/Graupl/core/commit/ac0ee541275c478dc8dfe2ae6d78179f20d24d1f))
* bump globals from 17.14.0 to 17.15.0 ([#24](https://github.com/Graupl/core/issues/24)) ([d146b1f](https://github.com/Graupl/core/commit/d146b1fb4d3be1996542d84cc7fb23e21af6dc3c))
* bump jsdom from 31.0.1 to 31.3.0 ([#37](https://github.com/Graupl/core/issues/37)) ([a7bcbd3](https://github.com/Graupl/core/commit/a7bcbd39f70e4659afc5d4efe00a6ab7a24f3780))
* bump lint-staged from 17.7.0 to 17.7.1 ([#49](https://github.com/Graupl/core/issues/49)) ([a681f7e](https://github.com/Graupl/core/commit/a681f7e6b0df6fd4ebd9fc2b93d2e31348870cfe))
* bump prettier from 3.10.1 to 3.10.3 ([#52](https://github.com/Graupl/core/issues/52)) ([ee6382b](https://github.com/Graupl/core/commit/ee6382b5b0cc0961ed38d262ae591c7300efa85f))
* bump rolldown from 1.3.4 to 1.4.0 ([#26](https://github.com/Graupl/core/issues/26)) ([68d6af1](https://github.com/Graupl/core/commit/68d6af1d975375bb6588eb83aa0b9ba1f09a4cb9))
* bump rolldown from 1.4.0 to 1.5.0 ([#35](https://github.com/Graupl/core/issues/35)) ([8ca8a30](https://github.com/Graupl/core/commit/8ca8a30f662870dfd0e7416904a30ef4f0325506))
* bump rolldown from 1.5.0 to 1.5.1 ([#51](https://github.com/Graupl/core/issues/51)) ([890cfad](https://github.com/Graupl/core/commit/890cfadc0900f40b56d5c18b1d363bec39d507a3))
* bump sass from 1.108.2 to 1.109.0 ([#38](https://github.com/Graupl/core/issues/38)) ([7182aea](https://github.com/Graupl/core/commit/7182aeaeab37ff8c8bd2c6023613e37f64b7cb4c))
* bump softprops/action-gh-release from 2 to 3 ([#44](https://github.com/Graupl/core/issues/44)) ([bd6f141](https://github.com/Graupl/core/commit/bd6f14182ccd404190f6dfa6864bd6ef1d1f73f1))
* bump stylelint from 18.1.0 to 18.2.0 ([#25](https://github.com/Graupl/core/issues/25)) ([8f31a54](https://github.com/Graupl/core/commit/8f31a54804167a196269999e10956f5056a9072d))
* bump vite from 8.4.0 to 8.4.4 ([#56](https://github.com/Graupl/core/issues/56)) ([a6b1767](https://github.com/Graupl/core/commit/a6b1767f6168cab58841fe671de106fe8345cb31))
* bump vue from 3.5.46 to 3.5.47 ([#39](https://github.com/Graupl/core/issues/39)) ([e5beb5b](https://github.com/Graupl/core/commit/e5beb5bf9ee41fef54f128af1d80860f8dbcc351))
* bump vue from 3.5.47 to 3.5.48 ([#57](https://github.com/Graupl/core/issues/57)) ([1c75860](https://github.com/Graupl/core/commit/1c75860bc5b7c6674c9fbf76ae3a4732f9ce57d1))
* **composer:** add information for packagist ([1538d74](https://github.com/Graupl/core/commit/1538d744f35949f08dafb1acc7c8240c4ce5fa64))
* fix proper release scripts ([ce7bf1a](https://github.com/Graupl/core/commit/ce7bf1a29caf2f95946930778ac8aefc17beef0d))
* **github:** update dependabot settings ([0ebeb74](https://github.com/Graupl/core/commit/0ebeb742e0afb0213a467cfe8ec6b19a20ad8280))
* **github:** use ci scope for ci changes in dependabot ([236d33a](https://github.com/Graupl/core/commit/236d33a3c642472913269380f83ff6e30354bcd4))
* **npm:** fix vite and sass compatibility ([4536f76](https://github.com/Graupl/core/commit/4536f7629b89eff008d60f06c6a8273d1a7d1200))
* **npm:** update accessible menu to latest ([fb516db](https://github.com/Graupl/core/commit/fb516dba0dbabc18b9c62f31d098f46298caacad))
* **npm:** update dependencies ([899bfff](https://github.com/Graupl/core/commit/899bfff17c8e65b7c6bd7e3a235423cd04e649eb))
* split Graupl Core into a standalone package ([06c63e3](https://github.com/Graupl/core/commit/06c63e320c2f948e4ec90b8230864cb83a7922de))
* update dependencies and config ([#34](https://github.com/Graupl/core/issues/34)) ([2290df0](https://github.com/Graupl/core/commit/2290df0e657dcd4bf9dbc432e2d8487db0432a36))
* **vite:** remove unused options ([0fe4592](https://github.com/Graupl/core/commit/0fe45923de64a80ebaced599d42fc2b11df8d819))

### Continuous Integration

* add dependent checks ([028ec65](https://github.com/Graupl/core/commit/028ec651749974c7ad09c3435351a3a065528d07))
* fix actions ([c0ab669](https://github.com/Graupl/core/commit/c0ab669e1396792c50178b2f96d69625b8f69c6b))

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
