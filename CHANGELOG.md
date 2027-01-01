# [1.3.0](https://github.com/urbi-dev/Chinchon/compare/v1.2.1...v1.3.0) (2027-01-01)

### Features

* save and resume multiple Chinchon games ([0b8be2d](https://github.com/urbi-dev/Chinchon/commit/0b8be2d7ed05c98cd280397eccbc2a6a94da86a8))

## [1.2.1](https://github.com/urbi-dev/Chinchon/compare/v1.2.0...v1.2.1) (2027-01-01)

### Bug Fixes

* **android:** sign production APKs and build with the release version ([9787824](https://github.com/urbi-dev/Chinchon/commit/97878242ad5506c7358b71c80978ffa0869d6da7))

# [1.2.0](https://github.com/urbi-dev/Chinchon/compare/v1.1.0...v1.2.0) (2027-01-01)

### Bug Fixes

* **deps:** remove vulnerable dependencies from app and release tooling ([66bc831](https://github.com/urbi-dev/Chinchon/commit/66bc8312943d33d99a5451f92fd567fc04e3516d))

### Features

* **brand:** pair the jester with a seven-card run of oros ([b009a38](https://github.com/urbi-dev/Chinchon/commit/b009a382fea3c9ef6736ba6868f72a74e33669ec))
* redesign the scorekeeper and resume games between rounds ([1241786](https://github.com/urbi-dev/Chinchon/commit/1241786793f327773f3be2a9d8b5ab35e80803a8))

# [1.1.0](https://github.com/urbi-dev/Chinchon/compare/v1.0.4...v1.1.0) (2026-07-01)


### Bug Fixes

* add Node.js setup and dependency installation steps in release workflow ([e8dd385](https://github.com/urbi-dev/Chinchon/commit/e8dd385203ed086f98703953db8d80a71ee3baeb))
* **ci:** add contents:write permission to release job and use built-in GITHUB_TOKEN ([0fed69a](https://github.com/urbi-dev/Chinchon/commit/0fed69af82fd047c176807220f0180ec704dd2b2))
* **ci:** add fetch-depth 0 to release checkout and fix web asset packaging ([24cb0af](https://github.com/urbi-dev/Chinchon/commit/24cb0af7c455124f29ab6210e66d98335b6f26e0))
* **ci:** add npm install step to release job so semantic-release finds local plugins ([552ce3c](https://github.com/urbi-dev/Chinchon/commit/552ce3c994532f78032907cb3fa2db68a55778f7))
* **ci:** correct version extraction and web deploy path in release workflow ([f73ddf8](https://github.com/urbi-dev/Chinchon/commit/f73ddf89ebf5a3bd3e4761c642bbb6d7e44285e0))
* **ci:** expose GITHUB_TOKEN to semantic-release and add issues/PR write permissions ([9fedf26](https://github.com/urbi-dev/Chinchon/commit/9fedf260636f49cb12e6c351a36d6b29f2813d99))
* move favicon to public directory for proper Expo dev server serving ([715ff3f](https://github.com/urbi-dev/Chinchon/commit/715ff3fab4aa67a90cbedb2196996a11491f6bb2))
* regenerate icons as TrueColor PNGs from SVGs ([d561fa9](https://github.com/urbi-dev/Chinchon/commit/d561fa91b1a5175fd9e1ff800b5d58619fa49e83))
* update CI workflows to use version input for artifact naming and streamline version retrieval ([1ff4c34](https://github.com/urbi-dev/Chinchon/commit/1ff4c349eed126fa1cf516778f21b03c4e6130bf))


### Features

* Add custom branded icon set for Chinchón app ([0a798e5](https://github.com/urbi-dev/Chinchon/commit/0a798e57a4ccc2c7fcc53dcc9762c03ad12f4b81))
* implement CI workflows for Android, Web, and Deployment processes ([9ecb78b](https://github.com/urbi-dev/Chinchon/commit/9ecb78b2822b1427aab1f84c261ce41f52eff2f5))
* replace Ionicons logo with custom Chinchón logo ([db56def](https://github.com/urbi-dev/Chinchon/commit/db56defa9777982c74abee824752e581e1e48b3a))

## [1.0.4](https://github.com/urbi-dev/Chinchon/compare/v1.0.3...v1.0.4) (2025-09-27)


### Bug Fixes

* restructure score buttons layout in ScoreModal for better organization ([ffd6b0e](https://github.com/urbi-dev/Chinchon/commit/ffd6b0ee5075a4502d541752aa52442f81d53ba9))
* update release workflow to improve build and artifact handling ([f634177](https://github.com/urbi-dev/Chinchon/commit/f634177ace755ad439df119c98f5233820985a74))

## [1.0.3](https://github.com/DevUrbi/Chinchon/compare/v1.0.2...v1.0.3) (2025-08-24)


### Bug Fixes

* update custom domain setting to use echo -n in deploy workflow ([ae98074](https://github.com/DevUrbi/Chinchon/commit/ae98074accfa2edbad2348fb89bc4c88dd8f48c9))

## [1.0.2](https://github.com/DevUrbi/Chinchon/compare/v1.0.1...v1.0.2) (2025-08-24)


### Bug Fixes

* standardize string quotes and improve code formatting in HomeScreen ([286dd11](https://github.com/DevUrbi/Chinchon/commit/286dd11ceffea2201d4b7b141544a3856c026d02))

## [1.0.1](https://github.com/DevUrbi/Chinchon/compare/v1.0.0...v1.0.1) (2025-08-24)


### Bug Fixes

* correct custom domain in GitHub Pages deployment ([3e22629](https://github.com/DevUrbi/Chinchon/commit/3e2262976e8ba523dd85a59cf0a1b51243f0a1d9))

# 1.0.0 (2025-08-24)


### Bug Fixes

* score limit to limit >100 ([27fedd4](https://github.com/DevUrbi/Chinchon/commit/27fedd47990a519a007b2f18c0d9d7ae9eedec6d))
* swap colors for positive and negative buttons in ScoreModal ([b3c7905](https://github.com/DevUrbi/Chinchon/commit/b3c7905f3023fe48f6e08f847a981eeca0eb96bc))
