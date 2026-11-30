## [2.0.0](https://github.com/wmfs/statebox/compare/v1.127.0...v2.0.0) (2026-11-30)

### ⚠ BREAKING CHANGES

* state machines with invalid Choice rules (unknown or
multiple operators, wrong comparison value types such as StringEquals: null
or NumericEquals: "5", non-boolean Is* values, missing Next, a Variable that
isn't a Path, or $$ Context Object Paths) now fail to load with a
ChoiceDefinitionError naming the state machine and state. Comparisons no
longer coerce types, so values of the wrong type fall through to the next
rule or Default. See the asl-choice-processor 2.0 upgrade notes.

### New Feature(s) :rocket:

* name the state machine and state in Choice definition errors [sc-34536] ([#684](https://github.com/wmfs/statebox/issues/684)) ([fc39f3d](https://github.com/wmfs/statebox/commit/fc39f3dc320fa7c6d79a9fa1e2a06977c1d1e55c))

### Documentation Changes :memo:

* document supported States Language features, gaps and API [sc-34557] ([#685](https://github.com/wmfs/statebox/issues/685)) ([fa8a825](https://github.com/wmfs/statebox/commit/fa8a825cd73acf6daf57f7ffcc2c74b3e5cd6423))

### Build system dependencies :hammer:

* **deps-dev:** update dependency axios to v1.21.1 ([#681](https://github.com/wmfs/statebox/issues/681)) ([a99a5b8](https://github.com/wmfs/statebox/commit/a99a5b871103f8f8c1dd956a6a59bb3d6c658c93))

### CICD Configuration Changes :construction_worker:

* add tymly-ci commit check [sc-34622] ([be0f0da](https://github.com/wmfs/statebox/commit/be0f0da8a10e4b3293f8dba18408f6a9e4d2eade))
* use wmfs/tymly-ci@1 [sc-34622] ([#687](https://github.com/wmfs/statebox/issues/687)) ([fff2274](https://github.com/wmfs/statebox/commit/fff22742cde1c09856b5545daf6589c772ed33f7))

## [1.127.0](https://github.com/wmfs/statebox/compare/v1.126.2...v1.127.0) (2026-11-17)

### New Feature(s) :rocket:

* [sc-34522] statebox: implement remaining States Language intrinsic functions ([#682](https://github.com/wmfs/statebox/issues/682)) ([ee6446f](https://github.com/wmfs/statebox/commit/ee6446fc05a29cf2e9642edc9f90d1b5c593feec))

## [1.126.2](https://github.com/wmfs/statebox/compare/v1.126.1...v1.126.2) (2026-11-17)

### Bug Fix(es) :bug:

* [sc-34529] statebox: ResultPath not set when a task result is 0 or another falsy value (GitHub [#406](https://github.com/wmfs/statebox/issues/406)) ([bf02308](https://github.com/wmfs/statebox/commit/bf0230837d00b6ffa6cf067dccd95d36d2e1024b))

## [1.126.1](https://github.com/wmfs/statebox/compare/v1.126.0...v1.126.1) (2026-11-16)

### Bug Fix(es) :bug:

* statebox errors thrown in async task resources [sc-34182] ([#679](https://github.com/wmfs/statebox/issues/679)) ([57870ff](https://github.com/wmfs/statebox/commit/57870ffed05c736c8e6a2caa2c853ae977fa9e9b))

## [1.126.0](https://github.com/wmfs/statebox/compare/v1.125.0...v1.126.0) (2026-11-06)

### Build system dependencies :hammer:

* **deps:** update dependency tokenizr to v2 ([#589](https://github.com/wmfs/statebox/issues/589)) ([657f36a](https://github.com/wmfs/statebox/commit/657f36a5caa22fa794cb07e0d17c6c9ad5b31435))

## [1.125.0](https://github.com/wmfs/statebox/compare/v1.124.0...v1.125.0) (2026-11-05)

### Build system dependencies :hammer:

* **deps:** update dependency uuid to v14 ([#680](https://github.com/wmfs/statebox/issues/680)) ([d57bf74](https://github.com/wmfs/statebox/commit/d57bf747187e16e6180abdab20979f96dfe73279))

## [1.124.0](https://github.com/wmfs/statebox/compare/v1.123.0...v1.124.0) (2026-11-03)

### Build system dependencies :hammer:

* **deps:** update dependency luxon to v3.7.2 ([#591](https://github.com/wmfs/statebox/issues/591)) ([26d1112](https://github.com/wmfs/statebox/commit/26d11129ddd1622b1ec3547f94595eaa6703d73a))

## [1.123.0](https://github.com/wmfs/statebox/compare/v1.122.0...v1.123.0) (2026-11-02)

### Build system dependencies :hammer:

* **deps:** update dependency debug to v4.4.3 ([#596](https://github.com/wmfs/statebox/issues/596)) ([4c1c02a](https://github.com/wmfs/statebox/commit/4c1c02a83906d4e6e5f0994d926b906c900231d9))

## [1.122.0](https://github.com/wmfs/statebox/compare/v1.121.0...v1.122.0) (2026-11-02)

### Build system dependencies :hammer:

* **deps-dev:** update dependency axios to v1.21.0 ([#678](https://github.com/wmfs/statebox/issues/678)) ([35422e9](https://github.com/wmfs/statebox/commit/35422e91d366837ac5103c0d188f8ecca074c7ce))
* **deps:** update dependency @wmfs/asl-choice-processor to v1.26.0 ([#676](https://github.com/wmfs/statebox/issues/676)) ([9269fe9](https://github.com/wmfs/statebox/commit/9269fe948c556b3bb7446367c052dcc5decb56d1))

## [1.121.0](https://github.com/wmfs/statebox/compare/v1.120.1...v1.121.0) (2026-10-30)

### Build system dependencies :hammer:

* **deps-dev:** fix conventionalcommit versions [sc-34125] ([7ff8eee](https://github.com/wmfs/statebox/commit/7ff8eee9656c317d2e233c9fd5ef4b1b6b585349))
* **deps-dev:** update dependency axios to v1.20.0 ([#669](https://github.com/wmfs/statebox/issues/669)) ([bcf60dc](https://github.com/wmfs/statebox/commit/bcf60dc5c9b2acfc85fe00b3eaaed3778c288a39))
* **deps-dev:** update dependency conventional-changelog-conventionalcommits to v10.4.0 ([#670](https://github.com/wmfs/statebox/issues/670)) ([149a65c](https://github.com/wmfs/statebox/commit/149a65c04b08db289c261202fdf51e617a05bb26))
* **deps-dev:** update dependency conventional-changelog-conventionalcommits to v10.4.1 ([#673](https://github.com/wmfs/statebox/issues/673)) ([dfa7f87](https://github.com/wmfs/statebox/commit/dfa7f8727f6429d9669bf8afcb0aaee4617a78ef))
* **deps-dev:** update dependency express to v5.3.0 ([#674](https://github.com/wmfs/statebox/issues/674)) ([0c8a245](https://github.com/wmfs/statebox/commit/0c8a245580e1ee2dd33f3df6dc14f7c9a56b3076))
* **deps-dev:** update dependency mocha to v12 ([#671](https://github.com/wmfs/statebox/issues/671)) ([6daa825](https://github.com/wmfs/statebox/commit/6daa825d2656ace39b9cddb14695b63ffae471f2))
* **deps-dev:** update dependency mocha to v12.0.3 ([#672](https://github.com/wmfs/statebox/issues/672)) ([ff06660](https://github.com/wmfs/statebox/commit/ff06660b89c3b1fb3eec4dd2f8f2339c2c9878d0))
* **deps:** update dependency dottie to v2.0.7 [security] ([#628](https://github.com/wmfs/statebox/issues/628)) ([699e00c](https://github.com/wmfs/statebox/commit/699e00cad919406f500ae1ccbca0d9bec27b0651))
* **deps:** update dependency jsonpath to v1.3.0 [security] ([#621](https://github.com/wmfs/statebox/issues/621)) ([8112afa](https://github.com/wmfs/statebox/commit/8112afa989b2f2b2a0a2a5ce036ad1e55194103e))
* **deps:** update dependency lodash to v4.18.1 [security] ([#615](https://github.com/wmfs/statebox/issues/615)) ([986cdd3](https://github.com/wmfs/statebox/commit/986cdd3249c7d9f1de0bdfd268a47be8c9947c8b))
* **deps:** update dependency uuid to v11.1.1 [security] ([#644](https://github.com/wmfs/statebox/issues/644)) ([5490383](https://github.com/wmfs/statebox/commit/5490383c0b5c657e197e1c7e8802ffdf5c5b81b2))

### Chores :pencil2:

* [sc-34117] Switch all repos' renovate.json to extend the shared preset ([#675](https://github.com/wmfs/statebox/issues/675)) ([88e7731](https://github.com/wmfs/statebox/commit/88e7731a9a633de097b60d6e8a00100f6da65062))

### CICD Configuration Changes :construction_worker:

* use github-app-token orb for release token [sc-34101] ([#677](https://github.com/wmfs/statebox/issues/677)) ([ab063ed](https://github.com/wmfs/statebox/commit/ab063ed4731143f840012a637e0c4d3b7e7fb097))

## [1.120.1](https://github.com/wmfs/statebox/compare/v1.120.0...v1.120.1) (2026-08-13)

## [1.120.0](https://github.com/wmfs/statebox/compare/v1.119.0...v1.120.0) (2025-11-25)

### Build system dependencies :hammer:

* **deps-dev:** update dependency @semantic-release/release-notes-generator to v14.1.0 ([#593](https://github.com/wmfs/statebox/issues/593)) ([e40750c](https://github.com/wmfs/statebox/commit/e40750cb9b3c80862de7a2849a343039aa589c83))
* **deps-dev:** update dependency axios to v1.12.1 ([#597](https://github.com/wmfs/statebox/issues/597)) ([0769540](https://github.com/wmfs/statebox/commit/076954019d17cde52de9a74226d5e1bc66905eac))
* **deps-dev:** update dependency axios to v1.12.2 ([#598](https://github.com/wmfs/statebox/issues/598)) ([aa45519](https://github.com/wmfs/statebox/commit/aa4551943d24f3fb73236e6a7a1b22c878409e3e))
* **deps-dev:** update dependency axios to v1.13.0 ([#605](https://github.com/wmfs/statebox/issues/605)) ([a945a23](https://github.com/wmfs/statebox/commit/a945a235677bdaadf1a5f6c1df5f59ad0d5484fa))
* **deps-dev:** update dependency axios to v1.13.1 ([#606](https://github.com/wmfs/statebox/issues/606)) ([f748693](https://github.com/wmfs/statebox/commit/f748693f1080f4d3663b054c8471f6946694292c))
* **deps-dev:** update dependency axios to v1.13.2 ([#607](https://github.com/wmfs/statebox/issues/607)) ([1b103c0](https://github.com/wmfs/statebox/commit/1b103c06cc16abc7dfc37f6c41d0b852c7c3fa82))
* **deps-dev:** update dependency mocha to v11.7.2 ([#590](https://github.com/wmfs/statebox/issues/590)) ([69aafe7](https://github.com/wmfs/statebox/commit/69aafe72996816597426e221f62f774dfe0d823a))
* **deps-dev:** update dependency mocha to v11.7.3 ([#600](https://github.com/wmfs/statebox/issues/600)) ([4e217db](https://github.com/wmfs/statebox/commit/4e217dbc779c15fcc4b16965fb2701e59490ca6d))
* **deps-dev:** update dependency mocha to v11.7.4 ([#601](https://github.com/wmfs/statebox/issues/601)) ([771f9d0](https://github.com/wmfs/statebox/commit/771f9d01cf9cc54b84c9c3738c60754327cba5ab))
* **deps-dev:** update dependency mocha to v11.7.5 ([#608](https://github.com/wmfs/statebox/issues/608)) ([f6be85b](https://github.com/wmfs/statebox/commit/f6be85b3f8b3c2a048d908a65585c49c1fd32247))
* **deps-dev:** update dependency semantic-release to v24.2.8 ([#595](https://github.com/wmfs/statebox/issues/595)) ([5bbbacb](https://github.com/wmfs/statebox/commit/5bbbacb99a877954e1be1e73aaec4cbc1b3343d8))
* **deps-dev:** update dependency semantic-release to v24.2.9 ([#599](https://github.com/wmfs/statebox/issues/599)) ([1d2b69f](https://github.com/wmfs/statebox/commit/1d2b69fe1c88ce908daab4827ade08ef3a83df8d))
* **deps-dev:** update dependency semantic-release to v25 ([#602](https://github.com/wmfs/statebox/issues/602)) ([104369f](https://github.com/wmfs/statebox/commit/104369f7ccb95fae73370681704c29f930b5dd14))
* **deps-dev:** update dependency semantic-release to v25.0.1 ([#603](https://github.com/wmfs/statebox/issues/603)) ([d0754ce](https://github.com/wmfs/statebox/commit/d0754ce4b2fe7f6c2a943ee6e6f9b9af33922075))
* **deps-dev:** update dependency semantic-release to v25.0.2 ([#609](https://github.com/wmfs/statebox/issues/609)) ([ad006bf](https://github.com/wmfs/statebox/commit/ad006bfef0b82ac6be5c34bdf0b984aff540a904))
* **deps:** update dependency @wmfs/asl-choice-processor to v1.25.0 ([#604](https://github.com/wmfs/statebox/issues/604)) ([4f68e5d](https://github.com/wmfs/statebox/commit/4f68e5d18987b22f830209be5017c9c9b4238319))

## [1.119.0](https://github.com/wmfs/statebox/compare/v1.118.0...v1.119.0) (2025-07-23)

### Build system dependencies :hammer:

* **deps-dev:** update dependency conventional-changelog-conventionalcommits to v9.1.0 ([#586](https://github.com/wmfs/statebox/issues/586)) ([dfc49a7](https://github.com/wmfs/statebox/commit/dfc49a769b5ebe0c12cd8a66c0d59d43090088ec))
* **deps-dev:** update dependency semantic-release to v24.2.7 ([#587](https://github.com/wmfs/statebox/issues/587)) ([a98bb10](https://github.com/wmfs/statebox/commit/a98bb10519583568106c21ff45de20be194faa4c))
* **deps:** update axios from 1.10.0 to 1.11.0 ([024e9af](https://github.com/wmfs/statebox/commit/024e9af1908895269e3421a6e8b2de3829855d37))

## [1.118.0](https://github.com/wmfs/statebox/compare/v1.117.0...v1.118.0) (2025-07-10)

### Build system dependencies :hammer:

* **deps-dev:** update dependency axios to v1.10.0 ([#581](https://github.com/wmfs/statebox/issues/581)) ([ac74ae7](https://github.com/wmfs/statebox/commit/ac74ae79e2a4d0c9aa5562cd6a8330f7ce518958))
* **deps-dev:** update dependency conventional-changelog-conventionalcommits to v9 ([#577](https://github.com/wmfs/statebox/issues/577)) ([12c6388](https://github.com/wmfs/statebox/commit/12c6388399c18a1a927f3ef31da8a92da0a3e36d))
* **deps-dev:** update dependency mocha to v11.3.0 ([#574](https://github.com/wmfs/statebox/issues/574)) ([725a204](https://github.com/wmfs/statebox/commit/725a2048fc1664f67b0f0c00cc3f0261cc3cca00))
* **deps-dev:** update dependency mocha to v11.4.0 ([#576](https://github.com/wmfs/statebox/issues/576)) ([f1fd74b](https://github.com/wmfs/statebox/commit/f1fd74b7ed3645471a41bf7b0c2b5df5e7a7205b))
* **deps-dev:** update dependency mocha to v11.5.0 ([#579](https://github.com/wmfs/statebox/issues/579)) ([82af3be](https://github.com/wmfs/statebox/commit/82af3be9d207657737b1b3016a246b0230a943a6))
* **deps-dev:** update dependency mocha to v11.6.0 ([#580](https://github.com/wmfs/statebox/issues/580)) ([e51c232](https://github.com/wmfs/statebox/commit/e51c232e329d14f1e386c4b71d49b833cde4519a))
* **deps-dev:** update dependency mocha to v11.7.0 ([#582](https://github.com/wmfs/statebox/issues/582)) ([50d4a5a](https://github.com/wmfs/statebox/commit/50d4a5a7357f247e9c54578c10aa909b13aff580))
* **deps-dev:** update dependency mocha to v11.7.1 ([#583](https://github.com/wmfs/statebox/issues/583)) ([538defc](https://github.com/wmfs/statebox/commit/538defc056cba14e78a6a6831a32f8f8712f61cd))
* **deps-dev:** update dependency semantic-release to v24.2.4 ([#575](https://github.com/wmfs/statebox/issues/575)) ([f419026](https://github.com/wmfs/statebox/commit/f419026e602749e61e5193b444c46e2a41261f7d))
* **deps-dev:** update dependency semantic-release to v24.2.5 ([#578](https://github.com/wmfs/statebox/issues/578)) ([428e694](https://github.com/wmfs/statebox/commit/428e694da3129177b1492af4033f8d2089c207e2))
* **deps-dev:** update dependency semantic-release to v24.2.6 ([#584](https://github.com/wmfs/statebox/issues/584)) ([512662e](https://github.com/wmfs/statebox/commit/512662e9e00cd5571546ca9b054513cdb4994b81))
* **deps:** update dependency luxon to v3.7.1 ([#585](https://github.com/wmfs/statebox/issues/585)) ([1897ce3](https://github.com/wmfs/statebox/commit/1897ce36e4b525df26f9cb562bd925bae5eee68e))

## [1.117.0](https://github.com/wmfs/statebox/compare/v1.116.0...v1.117.0) (2025-05-14)

### Build system dependencies :hammer:

* **deps-dev:** update dependency axios to v1.9.0 ([#571](https://github.com/wmfs/statebox/issues/571)) ([60844a1](https://github.com/wmfs/statebox/commit/60844a150cc05a1747656ff8568437f0ecb89158))
* **deps-dev:** update dependency mocha to v11.2.2 ([#572](https://github.com/wmfs/statebox/issues/572)) ([1558cf4](https://github.com/wmfs/statebox/commit/1558cf42e38ea8e4ba54dd15e317882c5a04eec2))
* **deps:** update dependency debug to v4.4.1 ([#573](https://github.com/wmfs/statebox/issues/573)) ([5da7571](https://github.com/wmfs/statebox/commit/5da7571b9ba8d5b7f46bc8383f9e90fd768271a9))

## [1.116.0](https://github.com/wmfs/statebox/compare/v1.115.0...v1.116.0) (2025-04-01)

### Build system dependencies :hammer:

* **deps-dev:** update dependency express to v5 ([#569](https://github.com/wmfs/statebox/issues/569)) ([e7eb2c3](https://github.com/wmfs/statebox/commit/e7eb2c30bb304a9d4d011139add32f2cf57f1247))
* **deps:** update dependency luxon to v3.6.1 ([#570](https://github.com/wmfs/statebox/issues/570)) ([42171f1](https://github.com/wmfs/statebox/commit/42171f1584c0cb73cb4148b73de9104e68c299f8))

## [1.115.0](https://github.com/wmfs/statebox/compare/v1.114.0...v1.115.0) (2025-03-31)

### Build system dependencies :hammer:

* **deps-dev:** update dependency axios to v1.8.1 ([#562](https://github.com/wmfs/statebox/issues/562)) ([f9b9138](https://github.com/wmfs/statebox/commit/f9b91381382e64f6b81a6edaa0a9350d57b1b830))
* **deps-dev:** update dependency axios to v1.8.2 ([#564](https://github.com/wmfs/statebox/issues/564)) ([b9e140b](https://github.com/wmfs/statebox/commit/b9e140b31528a8872806bfd74bb31211987f3ac6))
* **deps-dev:** update dependency axios to v1.8.3 ([#566](https://github.com/wmfs/statebox/issues/566)) ([b96e8d4](https://github.com/wmfs/statebox/commit/b96e8d4da317f96a2187d91dbbb680b59e925780))
* **deps-dev:** update dependency axios to v1.8.4 ([#567](https://github.com/wmfs/statebox/issues/567)) ([e9fa3aa](https://github.com/wmfs/statebox/commit/e9fa3aa5495df577a3bf6acad04ecf23989f3918))
* **deps-dev:** update dependency chai-string to v1.6.0 ([#565](https://github.com/wmfs/statebox/issues/565)) ([d1fec04](https://github.com/wmfs/statebox/commit/d1fec044c68601799983d0af39478afe910cd599))
* **deps:** update dependency luxon to v3.6.0 ([#568](https://github.com/wmfs/statebox/issues/568)) ([601ec82](https://github.com/wmfs/statebox/commit/601ec823c2c9de441acb9d47caf6935061a98387))

## [1.114.0](https://github.com/wmfs/statebox/compare/v1.113.0...v1.114.0) (2025-02-20)

### Build system dependencies :hammer:

* **deps-dev:** update dependency mocha to v11.1.0 ([#558](https://github.com/wmfs/statebox/issues/558)) ([fe2c18c](https://github.com/wmfs/statebox/commit/fe2c18c5fe89d180de41aa67d8383bf827a056a1))
* **deps-dev:** update dependency semantic-release to v24.2.2 ([#559](https://github.com/wmfs/statebox/issues/559)) ([f1533b1](https://github.com/wmfs/statebox/commit/f1533b16f563d337af67df230a4f1a1206fe849b))
* **deps-dev:** update dependency semantic-release to v24.2.3 ([#560](https://github.com/wmfs/statebox/issues/560)) ([4e56f5c](https://github.com/wmfs/statebox/commit/4e56f5c177de8dfb87c311048e70a6df25d28067))
* **deps:** update dependency uuid to v11.1.0 ([#561](https://github.com/wmfs/statebox/issues/561)) ([34a299c](https://github.com/wmfs/statebox/commit/34a299c999a8073b62cd5b08530303d343da8920))

## [1.113.0](https://github.com/wmfs/statebox/compare/v1.112.0...v1.113.0) (2025-01-10)

### Build system dependencies :hammer:

* **deps:** update dependency uuid to v11.0.5 ([#557](https://github.com/wmfs/statebox/issues/557)) ([7a02aba](https://github.com/wmfs/statebox/commit/7a02abaf59cfc36ffb7a67e39e1d65727bf80bed))

## [1.112.0](https://github.com/wmfs/statebox/compare/v1.111.0...v1.112.0) (2025-01-06)

### Build system dependencies :hammer:

* **deps-dev:** [sc-29160] Resolve issue with semantic-release changelog notes ([#556](https://github.com/wmfs/statebox/issues/556)) ([148b4a8](https://github.com/wmfs/statebox/commit/148b4a82b924d431f1f12ee15d668ed94a201f8c))
* **deps-dev:** update dependency semantic-release to v24.2.1 ([#555](https://github.com/wmfs/statebox/issues/555)) ([c2d5630](https://github.com/wmfs/statebox/commit/c2d56307c4d04a83d66468064156a099a9601d82))
* **deps:** update dependency uuid to v11.0.4 ([#554](https://github.com/wmfs/statebox/issues/554)) ([09360c5](https://github.com/wmfs/statebox/commit/09360c586b2321c8e4a99bc97712483bee0aed49))

# [1.111.0](https://github.com/wmfs/statebox/compare/v1.110.0...v1.111.0) (2024-12-09)

# [1.110.0](https://github.com/wmfs/statebox/compare/v1.109.0...v1.110.0) (2024-11-12)

# [1.109.0](https://github.com/wmfs/statebox/compare/v1.108.0...v1.109.0) (2024-11-04)

# [1.108.0](https://github.com/wmfs/statebox/compare/v1.107.0...v1.108.0) (2024-11-04)

# [1.107.0](https://github.com/wmfs/statebox/compare/v1.106.0...v1.107.0) (2024-11-04)

# [1.106.0](https://github.com/wmfs/statebox/compare/v1.105.0...v1.106.0) (2024-06-17)

# [1.105.0](https://github.com/wmfs/statebox/compare/v1.104.0...v1.105.0) (2023-12-18)

# [1.104.0](https://github.com/wmfs/statebox/compare/v1.103.0...v1.104.0) (2023-06-20)


### 🛠 Builds

* **deps:** update dependency dottie to v2.0.6 ([15a43a5](https://github.com/wmfs/statebox/commit/15a43a599b1cc2500a58db14efac8413501175d9))

# [1.103.0](https://github.com/wmfs/statebox/compare/v1.102.0...v1.103.0) (2023-06-20)


### 🛠 Builds

* **deps-dev:** update dependency [@semantic-release](https://github.com/semantic-release)/changelog to v6.0.3 ([3b4abaa](https://github.com/wmfs/statebox/commit/3b4abaa631ea327ea8f63f3cd55b9bc297a245b8))
* **deps-dev:** update dependency axios to v1.3.5 ([32b943b](https://github.com/wmfs/statebox/commit/32b943b12d3b3b36093b4ea198f7c80c9141f826))
* **deps-dev:** update dependency axios to v1.3.6 ([43c77c1](https://github.com/wmfs/statebox/commit/43c77c17795fed26580220dfa8a7b697d3badc45))
* **deps-dev:** update dependency axios to v1.4.0 ([10f4666](https://github.com/wmfs/statebox/commit/10f466664cbd961f559f1a8a7fc8135b3d25d1fb))
* **deps-dev:** update dependency semantic-release to v20.1.3 ([587f029](https://github.com/wmfs/statebox/commit/587f029b4f7142cf6a1d7c6b9eafb33202b65da8))
* **deps-dev:** update dependency semantic-release to v21 ([e05ef93](https://github.com/wmfs/statebox/commit/e05ef935395a3616b239445ce2130e9c9d85c827))
* **deps-dev:** update dependency semantic-release to v21.0.1 ([c9d2373](https://github.com/wmfs/statebox/commit/c9d237359a5a8ce70636765be953e75410065b57))
* **deps-dev:** update dependency semantic-release to v21.0.2 ([38755cc](https://github.com/wmfs/statebox/commit/38755ccbc8dc7363528078ecfdce08f93045824c))
* **deps-dev:** update dependency semantic-release to v21.0.3 ([5027cd8](https://github.com/wmfs/statebox/commit/5027cd82857a3b7c4f946dae16b87ab5dcf51a17))
* **deps-dev:** update dependency semantic-release to v21.0.5 ([fa9bed5](https://github.com/wmfs/statebox/commit/fa9bed50970635888e9eb71d8e48d6d63586d3f5))
* **deps-dev:** update dependency standard to v17.1.0 ([95f2ade](https://github.com/wmfs/statebox/commit/95f2adeade484257a6a084864890024a6d6072d1))
* **deps:** update dependency dottie to v2.0.4 [security] ([2ef236d](https://github.com/wmfs/statebox/commit/2ef236d1d7538e3b5d6b483a07c270f6cecf6fac))


### 📦 Code Refactoring

* standard code styling ([171b3c9](https://github.com/wmfs/statebox/commit/171b3c909a6e5d0c1fdcba5b2f992b1a01898a72))

# [1.102.0](https://github.com/wmfs/statebox/compare/v1.101.0...v1.102.0) (2023-03-13)


### 🛠 Builds

* **deps:** update dependency [@hapi](https://github.com/hapi)/boom to v10.0.1 ([d12e92e](https://github.com/wmfs/statebox/commit/d12e92e5199e913b73e8b537f0e68c10668b2c2e))

# [1.101.0](https://github.com/wmfs/statebox/compare/v1.100.0...v1.101.0) (2023-03-13)


### 🛠 Builds

* **deps:** update dependency luxon to v3.3.0 ([91684f1](https://github.com/wmfs/statebox/commit/91684f1312c6de1a973dfb4b2b08ca03826350ba))

# [1.100.0](https://github.com/wmfs/statebox/compare/v1.99.0...v1.100.0) (2023-03-13)


### 🛠 Builds

* **deps-dev:** update dependency axios to v1.3.4 ([0a9503b](https://github.com/wmfs/statebox/commit/0a9503b3afd4d51e3b6c9a3d09ca47fa9dba1a14))
* **deps-dev:** update dependency semantic-release to v20.1.1 ([98e0a2b](https://github.com/wmfs/statebox/commit/98e0a2bf83af4d0f181111f1bb060e464d4ec48a))
* **deps:** update dependency dottie to v2.0.3 ([f32eda5](https://github.com/wmfs/statebox/commit/f32eda5daad46c15793098afe229885029d5a560))

# [1.99.0](https://github.com/wmfs/statebox/compare/v1.98.0...v1.99.0) (2023-02-17)


### 🛠 Builds

* **deps-dev:** update dependency [@semantic-release](https://github.com/semantic-release)/changelog to v6.0.2 ([021f5bc](https://github.com/wmfs/statebox/commit/021f5bcbe594a25922dcac4bb2b390786426fde6))
* **deps-dev:** update dependency axios to v1.2.0 ([b493da7](https://github.com/wmfs/statebox/commit/b493da7bc7ac2bc97d9fb09d8d539c2e36eca3e2))
* **deps-dev:** update dependency axios to v1.2.1 ([258423a](https://github.com/wmfs/statebox/commit/258423a16f830e85464883cb80566d8206096792))
* **deps-dev:** update dependency axios to v1.2.2 ([98adefa](https://github.com/wmfs/statebox/commit/98adefa30cabdd4a8594b52001762532bef6b458))
* **deps-dev:** update dependency axios to v1.2.3 ([3f9ead1](https://github.com/wmfs/statebox/commit/3f9ead12f140e15a641705a600aa35b2e6a8523e))
* **deps-dev:** update dependency axios to v1.2.4 ([332f796](https://github.com/wmfs/statebox/commit/332f796f92dd7240565c465deba509b97527fd83))
* **deps-dev:** update dependency axios to v1.2.5 ([d60fa5d](https://github.com/wmfs/statebox/commit/d60fa5d8152b6923faac7baf633643ff3ce7d859))
* **deps-dev:** update dependency axios to v1.2.6 ([720c825](https://github.com/wmfs/statebox/commit/720c825a2d6ad10296a34285b79a532380961399))
* **deps-dev:** update dependency axios to v1.3.0 ([c6ad229](https://github.com/wmfs/statebox/commit/c6ad2292873eefcddd43f8af79e8e7286b3601b0))
* **deps-dev:** update dependency axios to v1.3.1 ([ce694ae](https://github.com/wmfs/statebox/commit/ce694aec6276ad42d74d585aca32e7add0675d77))
* **deps-dev:** update dependency axios to v1.3.2 ([4fc006a](https://github.com/wmfs/statebox/commit/4fc006a65b350845020309ba2115bee97d96837b))
* **deps-dev:** update dependency axios to v1.3.3 ([92f9f03](https://github.com/wmfs/statebox/commit/92f9f03828e254d18b21fe541ccf0c39481b781b))
* **deps-dev:** update dependency chai to v4.3.7 ([bc7fc12](https://github.com/wmfs/statebox/commit/bc7fc127fcbc979a6ac5238fbef1e1a8a6ba8c89))
* **deps-dev:** update dependency mocha to v10.2.0 ([e2f1f89](https://github.com/wmfs/statebox/commit/e2f1f89bc5e196e688edaeffbdb54ebdd6740bcf))
* **deps-dev:** update dependency semantic-release to v20 ([13476d9](https://github.com/wmfs/statebox/commit/13476d91e3227058d85b596e0f728209945de9d9))
* **deps-dev:** update dependency semantic-release to v20.0.1 ([1731bac](https://github.com/wmfs/statebox/commit/1731bac6d6b30c2aa2687fd5ef6ebf99ea6b9af8))
* **deps-dev:** update dependency semantic-release to v20.0.2 ([62a3567](https://github.com/wmfs/statebox/commit/62a35678916a8b631bad316dc5603f9d1095d834))
* **deps-dev:** update dependency semantic-release to v20.0.3 ([c284775](https://github.com/wmfs/statebox/commit/c284775545033f4688c9ef3116c4af3e50dafda9))
* **deps-dev:** update dependency semantic-release to v20.0.4 ([cde3edb](https://github.com/wmfs/statebox/commit/cde3edb70b83d3f72addb1e42b79a172d19f5cea))
* **deps-dev:** update dependency semantic-release to v20.1.0 ([c161940](https://github.com/wmfs/statebox/commit/c16194042aae322b51e57b3c7ac58f549da0582a))
* **deps:** update dependency luxon to v3.2.1 [security] ([07fc7c4](https://github.com/wmfs/statebox/commit/07fc7c4cda30b0cf970b22e9768a490d6cc712e2))

# [1.98.0](https://github.com/wmfs/statebox/compare/v1.97.0...v1.98.0) (2022-11-01)


### 🛠 Builds

* **deps:** update all deps ([4eea29f](https://github.com/wmfs/statebox/commit/4eea29f12bf8cfe487fd5c22b65e93a3cb8055ea))

# [1.97.0](https://github.com/wmfs/statebox/compare/v1.96.0...v1.97.0) (2022-11-01)


### 🛠 Builds

* **deps:** update dependency luxon to v3 ([71c7fc1](https://github.com/wmfs/statebox/commit/71c7fc18344b9d124d038be29b1be086a20e593a))

# [1.96.0](https://github.com/wmfs/statebox/compare/v1.95.0...v1.96.0) (2022-11-01)


### 🛠 Builds

* **deps-dev:** update dependency express to v4.18.2 ([d34b658](https://github.com/wmfs/statebox/commit/d34b6580e385a6ff23144599204f05daa472d879))
* **deps-dev:** update dependency mocha to v10.1.0 ([57d8b07](https://github.com/wmfs/statebox/commit/57d8b071eda8aca63fdd18f0a41797e747d14ece))
* **deps-dev:** update dependency semantic-release to v19.0.5 ([d37bd97](https://github.com/wmfs/statebox/commit/d37bd97cf3e78458d7663dd3a6ce5de0541b92e4))
* **deps:** update dependency uuid to v9 ([915e982](https://github.com/wmfs/statebox/commit/915e9828440a2f1ee02df75495fe889598da996f))

# [1.95.0](https://github.com/wmfs/statebox/compare/v1.94.2...v1.95.0) (2022-10-11)


### 🛠 Builds

* **deps-dev:** update dependency semantic-release to v19.0.3 ([1e9ff73](https://github.com/wmfs/statebox/commit/1e9ff737d38298181024a00974cc7d4bc4a1f12e))
* **deps:** update dependency [@wmfs](https://github.com/wmfs)/asl-choice-processor to v1.24.0 ([89c2d0a](https://github.com/wmfs/statebox/commit/89c2d0a23b48cc11c769706e6b82e7b5693c75ce))

## [1.94.2](https://github.com/wmfs/statebox/compare/v1.94.1...v1.94.2) (2022-05-10)


### 🐛 Bug Fixes

* check update last described is true ([48bbb04](https://github.com/wmfs/statebox/commit/48bbb04fe95edcf13cecfe5c66881eb548038c50))

## [1.94.1](https://github.com/wmfs/statebox/compare/v1.94.0...v1.94.1) (2022-05-09)


### 🐛 Bug Fixes

* describe execution has option to update timestamp ([93f628f](https://github.com/wmfs/statebox/commit/93f628fb7e14482c51563d1847eb2d5c2ac97a52))


### 🛠 Builds

* **deps-dev:** update dependency axios to v0.26.0 ([f0016e1](https://github.com/wmfs/statebox/commit/f0016e1807b96cdc0e969a966cab9487574ad00c))
* **deps-dev:** update dependency axios to v0.26.1 ([7251d90](https://github.com/wmfs/statebox/commit/7251d9087d312b6ad448f0af9d0209e78725ba4d))
* **deps-dev:** update dependency chai to v4.3.6 ([bcfda41](https://github.com/wmfs/statebox/commit/bcfda413c54d52bda525b58efdaf432639f78a27))
* **deps-dev:** update dependency express to v4.17.3 ([db9f792](https://github.com/wmfs/statebox/commit/db9f79285ea6fef1a6f9ec2a904898d651f2d3f9))
* **deps-dev:** update dependency express to v4.18.0 ([dae26e2](https://github.com/wmfs/statebox/commit/dae26e229a851f7447cef54901df76c74e5da232))
* **deps-dev:** update dependency express to v4.18.1 ([0c893bf](https://github.com/wmfs/statebox/commit/0c893bfedb128d1298d6eb922b0a9173cd522ff6))
* **deps-dev:** update dependency mocha to v10 ([2f0417e](https://github.com/wmfs/statebox/commit/2f0417eeea76d0df818c2e37ff9855424ad13137))
* **deps-dev:** update dependency mocha to v9.2.1 ([d7bac02](https://github.com/wmfs/statebox/commit/d7bac023a5ed07b9068f1df28514fe1e3af7790d))
* **deps-dev:** update dependency mocha to v9.2.2 ([8bec36e](https://github.com/wmfs/statebox/commit/8bec36e6a8f77f67ecb167e5fcd2c9d9e7eaad37))
* **deps-dev:** update dependency semantic-release to v19 ([2b253a5](https://github.com/wmfs/statebox/commit/2b253a58a1b3d3b837144a34768c043037ef68b2))
* **deps-dev:** update dependency standard to v17 ([fecc14c](https://github.com/wmfs/statebox/commit/fecc14c9e667115f61208e420648360adf698c1b))
* **deps-dev:** update semantic-release monorepo ([ae96122](https://github.com/wmfs/statebox/commit/ae96122d55f9a557048983c8243aa30b293c971f))

# [1.94.0](https://github.com/wmfs/statebox/compare/v1.93.2...v1.94.0) (2022-02-15)


### 🐛 Bug Fixes

* handle undefined/null values when evaluating jsonpath ([fee51c2](https://github.com/wmfs/statebox/commit/fee51c22ea687269fb8e7da3eca2748e8031909b))


### 🛠 Builds

* **deps-dev:** update dependency axios to v0.24.0 ([7d241bf](https://github.com/wmfs/statebox/commit/7d241bf94713db42a3b22875714ba923e0e38816))
* **deps:** update dependency [@hapi](https://github.com/hapi)/boom to v9.1.4 ([d92be2d](https://github.com/wmfs/statebox/commit/d92be2dff4dc3720c9a630eaffd8b57a9742e417))
* **deps:** update dependency luxon to v1.28.0 ([c0185d2](https://github.com/wmfs/statebox/commit/c0185d283bff314cc1667be93ecbf35959eda055))


### 🚨 Tests

* amend expect for missing property ([79f0c75](https://github.com/wmfs/statebox/commit/79f0c75863f0dd96c2e76660342902511bc4f772))

## [1.93.2](https://github.com/wmfs/statebox/compare/v1.93.1...v1.93.2) (2021-10-21)


### 🐛 Bug Fixes

* add indexes to execution model ([03df6ac](https://github.com/wmfs/statebox/commit/03df6ac950d363061ebce185ee1ac64671c96550))


### 🛠 Builds

* **deps-dev:** bump mocha from 9.0.2 to 9.0.3 ([1aeeb33](https://github.com/wmfs/statebox/commit/1aeeb333621237e31bc6471b0f32838c58360b21))
* **deps-dev:** update dependency [@semantic-release](https://github.com/semantic-release)/changelog to v6 ([0407d40](https://github.com/wmfs/statebox/commit/0407d40f4dfb8f546f286c7c344f7005543b64dc))
* **deps-dev:** update dependency [@semantic-release](https://github.com/semantic-release)/git to v10 ([7be21fa](https://github.com/wmfs/statebox/commit/7be21fa2f68065db8683763949f2662dbbba6742))
* **deps-dev:** update dependency [@semantic-release](https://github.com/semantic-release)/git to v9.0.1 ([73b1a7e](https://github.com/wmfs/statebox/commit/73b1a7e8d5e515d97e0c91373c37adacee5c44a1))
* **deps-dev:** update dependency axios to v0.21.2 ([bedde78](https://github.com/wmfs/statebox/commit/bedde78d680f1d2cb4d0453a02de0c7ddb0c2567))
* **deps-dev:** update dependency axios to v0.21.3 ([9ce46f5](https://github.com/wmfs/statebox/commit/9ce46f54a5a851656ae683d2a5630b3c355860e3))
* **deps-dev:** update dependency axios to v0.21.4 ([35e4693](https://github.com/wmfs/statebox/commit/35e469323c30ed2731ecfa71b4b1c2c643948bc7))
* **deps-dev:** update dependency axios to v0.22.0 ([f4d95f3](https://github.com/wmfs/statebox/commit/f4d95f37ca2f5031bd996541ab8ab921474649de))
* **deps-dev:** update dependency axios to v0.23.0 ([b2fbbc2](https://github.com/wmfs/statebox/commit/b2fbbc2cb581781e0e934acf693e873f3fbedd84))
* **deps-dev:** update dependency codecov to v3.8.3 ([64dd0d5](https://github.com/wmfs/statebox/commit/64dd0d5b63a11d10a0c8ddd0363527804ebdf029))
* **deps-dev:** update dependency mocha to v9.1.0 ([3bf3545](https://github.com/wmfs/statebox/commit/3bf35457ea830485b812de878a3e7e242c913147))
* **deps-dev:** update dependency mocha to v9.1.1 ([eb0b894](https://github.com/wmfs/statebox/commit/eb0b894664bc8f8e17cb929f03b9d6f27801105f))
* **deps-dev:** update dependency mocha to v9.1.2 ([c678b35](https://github.com/wmfs/statebox/commit/c678b35c037218d7003c6fdc6764335639e961a9))
* **deps-dev:** update dependency mocha to v9.1.3 ([331b50e](https://github.com/wmfs/statebox/commit/331b50eb72b8973e49212ae7f2d995af8efd077b))
* **deps-dev:** update dependency semantic-release to v17.4.5 ([6647844](https://github.com/wmfs/statebox/commit/66478442c1ee2f36c6164b9eaedfb0c5da914775))
* **deps-dev:** update dependency semantic-release to v17.4.6 ([400190c](https://github.com/wmfs/statebox/commit/400190cbbd4ea00f762d173e310b807525c4c12b))
* **deps-dev:** update dependency semantic-release to v17.4.7 ([d209730](https://github.com/wmfs/statebox/commit/d209730c0029987f19a5ae1682094047fc3fc533))
* **deps-dev:** update dependency semantic-release to v18 ([cb3d72d](https://github.com/wmfs/statebox/commit/cb3d72dab3aaf8b626ad9957c5d568cf758bf381))
* **deps-dev:** update dependency standard to v16.0.4 ([a4e1c69](https://github.com/wmfs/statebox/commit/a4e1c69418d98f19af0b42650169285cee3ff178))


### ♻️ Chores

* add renovate config [ch6600] ([e1382ef](https://github.com/wmfs/statebox/commit/e1382ef5fe2c9223b34d2f70c74df29385977f69))

## [1.93.1](https://github.com/wmfs/statebox/compare/v1.93.0...v1.93.1) (2021-07-15)


### 🐛 Bug Fixes

* change use of defaultsDeep to mergeWith, as defaultsDeep doesn't work so well with array Issue [#361](https://github.com/wmfs/statebox/issues/361) ([8136e9a](https://github.com/wmfs/statebox/commit/8136e9adb4233fcb1a096ad9d5b13cf576fbae86))

# [1.93.0](https://github.com/wmfs/statebox/compare/v1.92.0...v1.93.0) (2021-07-09)


### 🛠 Builds

* **deps:** bump debug from 4.3.1 to 4.3.2 ([99ee3a6](https://github.com/wmfs/statebox/commit/99ee3a6220998df3bae0d9b199648c9752b6dbef))
* **deps-dev:** bump mocha from 8.4.0 to 9.0.0 ([b0ac739](https://github.com/wmfs/statebox/commit/b0ac739a8f7c94e6dac9748a9d4ed99112320427))
* **deps-dev:** bump mocha from 9.0.0 to 9.0.1 ([cf34f46](https://github.com/wmfs/statebox/commit/cf34f4653b45243b4f32d656ae90abcd170d3517))
* **deps-dev:** bump mocha from 9.0.1 to 9.0.2 ([0621277](https://github.com/wmfs/statebox/commit/06212779e15bc9c9306541e28bd27ce8046c5c63))
* **deps-dev:** bump semantic-release from 17.4.3 to 17.4.4 ([d65168b](https://github.com/wmfs/statebox/commit/d65168bebceb59ed4ea5ca476f40f3c3a51d2a67))

# [1.92.0](https://github.com/wmfs/statebox/compare/v1.91.0...v1.92.0) (2021-05-26)


### 🛠 Builds

* **deps:** bump luxon from 1.26.0 to 1.27.0 ([922e4d5](https://github.com/wmfs/statebox/commit/922e4d58181f25a2c105f04e68ca36b1e312c5dd))
* **deps-dev:** bump semantic-release from 17.4.2 to 17.4.3 ([e7c07ad](https://github.com/wmfs/statebox/commit/e7c07ad0b8ab2130cbe3ad843aac9a2633de7047))

# [1.91.0](https://github.com/wmfs/statebox/compare/v1.90.0...v1.91.0) (2021-05-11)


### 🛠 Builds

* **deps:** bump [@wmfs](https://github.com/wmfs)/asl-choice-processor from 1.21.0 to 1.22.0 ([1ef1f3b](https://github.com/wmfs/statebox/commit/1ef1f3b5cfcae37cd5f81259afc25296044a19a6))

# [1.90.0](https://github.com/wmfs/statebox/compare/v1.89.0...v1.90.0) (2021-05-11)


### 🛠 Builds

* **deps:** revert jsonpath to 1.1.1 [ch6167] ([075f9c0](https://github.com/wmfs/statebox/commit/075f9c049b3fb7473194ca64365d18c82072adfd))

# [1.89.0](https://github.com/wmfs/statebox/compare/v1.88.0...v1.89.0) (2021-05-10)


### 🛠 Builds

* **deps:** bump [@wmfs](https://github.com/wmfs)/asl-choice-processor from 1.19.0 to 1.21.0 ([920b886](https://github.com/wmfs/statebox/commit/920b886aa8199cdb0411721c82805ce8dfea9843))

# [1.88.0](https://github.com/wmfs/statebox/compare/v1.87.0...v1.88.0) (2021-05-10)


### 🛠 Builds

* **deps:** use master branch for wmfs/jsonpath [ch6167] ([83856d4](https://github.com/wmfs/statebox/commit/83856d48afeb1ff8059f81029f829f41ea71a025))

# [1.87.0](https://github.com/wmfs/statebox/compare/v1.86.1...v1.87.0) (2021-05-10)


### 🛠 Builds

* **deps:** bump jsonpath from 1.1.0 to 1.1.1 ([08905dc](https://github.com/wmfs/statebox/commit/08905dc57023aad7374db7eb68f6c7667996c101))
* **deps-dev:** bump codecov from 3.8.1 to 3.8.2 ([0aea1a9](https://github.com/wmfs/statebox/commit/0aea1a9486823436f370066ca4a647d608bce455))
* **deps-dev:** bump mocha from 8.3.2 to 8.4.0 ([0741ea4](https://github.com/wmfs/statebox/commit/0741ea4f13956a9cecbce0a4a75495186434cef1))

## [1.86.1](https://github.com/wmfs/statebox/compare/v1.86.0...v1.86.1) (2021-03-18)


### 🐛 Bug Fixes

* 🐛 Make sure executionOptions are passed to children ([83497c0](https://github.com/wmfs/statebox/commit/83497c046d23b83e55d81f896bbb75895ebced78))


### 🚨 Tests

* 💍 Extend Map test with two states in the branch ([09d278b](https://github.com/wmfs/statebox/commit/09d278bc28bb3da751c1a5452e77e796370a8d9f))

# [1.86.0](https://github.com/wmfs/statebox/compare/v1.85.0...v1.86.0) (2021-03-17)


### 🛠 Builds

* **deps:** bump [@hapi](https://github.com/hapi)/boom from 9.1.1 to 9.1.2 ([398b034](https://github.com/wmfs/statebox/commit/398b034a3a195d5c8cfb73f52bb885a4e1f03880))
* **deps-dev:** bump chai from 4.3.0 to 4.3.1 ([d0d4c94](https://github.com/wmfs/statebox/commit/d0d4c941083b63f770f56f15043db228a41f7b59))
* **deps-dev:** bump chai from 4.3.1 to 4.3.2 ([4f4a34d](https://github.com/wmfs/statebox/commit/4f4a34dd3e117af6ae9a38ca4f92a566e27004ba))
* **deps-dev:** bump chai from 4.3.2 to 4.3.3 ([3ec4ad9](https://github.com/wmfs/statebox/commit/3ec4ad9af9d768b775ba4c141c6ca15398290446))
* **deps-dev:** bump chai from 4.3.3 to 4.3.4 ([d2af61c](https://github.com/wmfs/statebox/commit/d2af61cf86517a5ed3001a3f83a5b0862aa89dca))
* **deps-dev:** bump mocha from 8.3.0 to 8.3.1 ([51a5653](https://github.com/wmfs/statebox/commit/51a5653ae9cab91b86fd265393854a19c6f19646))
* **deps-dev:** bump mocha from 8.3.1 to 8.3.2 ([ba726b0](https://github.com/wmfs/statebox/commit/ba726b0d7dbe2320a5670eaa93cc3e423e0de817))
* **deps-dev:** bump semantic-release from 17.3.9 to 17.4.0 ([bd94a7c](https://github.com/wmfs/statebox/commit/bd94a7cd5322e1fd5cdc8d1b2229d5cfbe9d4d83))
* **deps-dev:** bump semantic-release from 17.4.0 to 17.4.1 ([13946d9](https://github.com/wmfs/statebox/commit/13946d92689b9c7dc77006b03f0c60ce281ec110))
* **deps-dev:** bump semantic-release from 17.4.1 to 17.4.2 ([895245b](https://github.com/wmfs/statebox/commit/895245bf89c0e5d385f1392813dc0a5bcf4ac902))

# [1.85.0](https://github.com/wmfs/statebox/compare/v1.84.0...v1.85.0) (2021-02-24)


### 🛠 Builds

* **deps:** bump [@wmfs](https://github.com/wmfs)/asl-choice-processor from 1.18.0 to 1.19.0 ([b5eb16f](https://github.com/wmfs/statebox/commit/b5eb16f9a6870f80d69c0046414d7bbd29f33547))

# [1.84.0](https://github.com/wmfs/statebox/compare/v1.83.0...v1.84.0) (2021-02-24)


### 🛠 Builds

* **deps:** bump lodash from 4.17.20 to 4.17.21 ([4927ac0](https://github.com/wmfs/statebox/commit/4927ac08d415e39b0902a4ea77463b6752f72efa))

# [1.83.0](https://github.com/wmfs/statebox/compare/v1.82.0...v1.83.0) (2021-02-17)


### 🛠 Builds

* **deps:** bump luxon from 1.25.0 to 1.26.0 ([4b8a774](https://github.com/wmfs/statebox/commit/4b8a774de3b6dfa3effa44e227c279e05a9c8af8))
* **deps-dev:** bump chai from 4.2.0 to 4.3.0 ([b36b758](https://github.com/wmfs/statebox/commit/b36b75890680c664d756936a6cb064a1c3acc9ac))
* **deps-dev:** bump mocha from 8.2.1 to 8.3.0 ([365f7f1](https://github.com/wmfs/statebox/commit/365f7f1169a26b43b2a9a493bbb1e8d59f076b96))
* **deps-dev:** bump semantic-release from 17.3.4 to 17.3.5 ([a029524](https://github.com/wmfs/statebox/commit/a029524ec8c9d943572ab90e68dd50023246d0ca))
* **deps-dev:** bump semantic-release from 17.3.5 to 17.3.6 ([62b0eff](https://github.com/wmfs/statebox/commit/62b0eff10732ac95984be7ecc32e6e90472385e3))
* **deps-dev:** bump semantic-release from 17.3.6 to 17.3.7 ([7f1cec9](https://github.com/wmfs/statebox/commit/7f1cec9da097d4302d601ec194e8a9fd35b5a741))
* **deps-dev:** bump semantic-release from 17.3.7 to 17.3.8 ([143e1c3](https://github.com/wmfs/statebox/commit/143e1c3aef38721b23e9a0a4a7884e8fc800c64b))
* **deps-dev:** bump semantic-release from 17.3.8 to 17.3.9 ([a8525ef](https://github.com/wmfs/statebox/commit/a8525efea3b5f2ed8a24200f165107e5628c44c7))

# [1.82.0](https://github.com/wmfs/statebox/compare/v1.81.0...v1.82.0) (2021-01-20)


### 🛠 Builds

* **deps:** bump [@wmfs](https://github.com/wmfs)/asl-choice-processor from 1.17.0 to 1.18.0 ([de15801](https://github.com/wmfs/statebox/commit/de1580196cc443b53b89c725f888fcf40de622b8))
* **deps-dev:** bump semantic-release from 17.3.3 to 17.3.4 ([81307b0](https://github.com/wmfs/statebox/commit/81307b044a91b79628aebe2a518055064276c23d))

# [1.81.0](https://github.com/wmfs/statebox/compare/v1.80.0...v1.81.0) (2021-01-19)


### 🛠 Builds

* **deps:** bump jsonpath from 1.0.2 to 1.1.0 ([40682c9](https://github.com/wmfs/statebox/commit/40682c9e49f7702262a83e10519fcf76e340c2ed))
* **deps-dev:** bump semantic-release from 17.3.1 to 17.3.2 ([6376c18](https://github.com/wmfs/statebox/commit/6376c1815afc32ec06d168ca11170d5f4186e52b))
* **deps-dev:** bump semantic-release from 17.3.2 to 17.3.3 ([7d40894](https://github.com/wmfs/statebox/commit/7d40894b18761f6ef6b8101934e90004ee67981a))

# [1.80.0](https://github.com/wmfs/statebox/compare/v1.79.0...v1.80.0) (2021-01-05)


### 🛠 Builds

* **deps:** bump [@hapi](https://github.com/hapi)/boom from 9.1.0 to 9.1.1 ([dd8708d](https://github.com/wmfs/statebox/commit/dd8708df20e0a03fe53ea3cdfd9d81ac8bfb956f))
* **deps-dev:** bump axios from 0.21.0 to 0.21.1 ([39c3786](https://github.com/wmfs/statebox/commit/39c378639ffc2f82d335b2a1ca399379008f27f7))
* **deps-dev:** bump semantic-release from 17.3.0 to 17.3.1 ([7accbec](https://github.com/wmfs/statebox/commit/7accbec059a4f14c77e92825cc6f8300ed82ed21))

# [1.79.0](https://github.com/wmfs/statebox/compare/v1.78.0...v1.79.0) (2020-12-12)


### 🐛 Bug Fixes

* State.run hasn't used the optionalCallback parameter for ages. Removed. ([9733a34](https://github.com/wmfs/statebox/commit/9733a34041e9cec2e1b20137a0324dfdf5d806b4))


### 🛠 Builds

* **deps:** bump debug from 4.2.0 to 4.3.1 ([787552e](https://github.com/wmfs/statebox/commit/787552e01d5c2f286173c0df3c6de1fdc4724082))
* **deps:** bump uuid from 8.3.1 to 8.3.2 ([4fb45ba](https://github.com/wmfs/statebox/commit/4fb45ba50df2c335e69c51c2c208f7300d253c55))


### 📦 Code Refactoring

* Convert Modules from global singleton to a class ([922a4c2](https://github.com/wmfs/statebox/commit/922a4c29d76d0e5b00c95b5895d22c1b25fff4de))
* Fold executioner into StateBox ([5baad3e](https://github.com/wmfs/statebox/commit/5baad3e2ea2a178a2223690015faad26c4a82ffc))
* Made StateMachines into an object used as a member of Statebox ([0f0cf04](https://github.com/wmfs/statebox/commit/0f0cf045e713ec6d50cdb102f54b7a8aba79e64e))
* Make Resources into a class, rather than a global singleton. ([aa9c164](https://github.com/wmfs/statebox/commit/aa9c16467738cda505c15cedb2dbb1a749e2e103))
* Move dao setup code out of the Statebox class. ([8943d76](https://github.com/wmfs/statebox/commit/8943d760d381292bdc7b6a938f591cf38111af3b))
* Rework waitUntilStoppedRunning from polling to trigger ([78d78b6](https://github.com/wmfs/statebox/commit/78d78b69f9d43c4916f6275b5918f38f4878dffa))
* Simplify StateBox.startExecution ([99ddbf6](https://github.com/wmfs/statebox/commit/99ddbf6d0bdf577a3995f08b934f22f29848155a))


### 🚨 Tests

* Add a little bit of margin on the wait tests to prevent false negatives ([f946a09](https://github.com/wmfs/statebox/commit/f946a09447e845d235e241fd2ad9ac1cb7897677))

# [1.78.0](https://github.com/wmfs/statebox/compare/v1.77.0...v1.78.0) (2020-12-05)


### ✨ Features

* States can have both InputPath and Parameters ([992e05d](https://github.com/wmfs/statebox/commit/992e05d1cd60a93178ad945a48c733276ff00c0d))


### 🛠 Builds

* **deps-dev:** bump semantic-release from 17.2.3 to 17.3.0 ([f1982d7](https://github.com/wmfs/statebox/commit/f1982d7a011925a1ac649d9e73de52e8474857aa))


### 🚨 Tests

* Slightly more complex input to Task state tests ([2b1005e](https://github.com/wmfs/statebox/commit/2b1005e5b389a2f0ac7635f30286ac863e47d298))

# [1.77.0](https://github.com/wmfs/statebox/compare/v1.76.0...v1.77.0) (2020-11-21)


### ✨ Features

* **result-selector:** Last load of tests, confirming result selector operation ([64ac646](https://github.com/wmfs/statebox/commit/64ac64626adb4fccf0770e215db421e8caebf033))


### 🐛 Bug Fixes

* Extend findResultPathHandler to take resultSelector ([870a920](https://github.com/wmfs/statebox/commit/870a92059f885ebd063237cb008f55d62eb21296))
* Hook in resultSelector ([e4f84e4](https://github.com/wmfs/statebox/commit/e4f84e48470d25a11d1d5626e27fcaeb3a6da622))


### 🛠 Builds

* **deps-dev:** bump semantic-release from 17.2.2 to 17.2.3 ([3d64c2f](https://github.com/wmfs/statebox/commit/3d64c2fc10190baa47fcd4808a98da75317c8efe))
* **deps-dev:** bump standard from 16.0.2 to 16.0.3 ([f22354e](https://github.com/wmfs/statebox/commit/f22354e6dbb7f74900ac4c86573f62f572e7035f))


### 📦 Code Refactoring

* Corrected test file name ([e2ad05c](https://github.com/wmfs/statebox/commit/e2ad05cdb51a7e5db3a696bf6934cf5807633c12))
* Pull all the parameter handler code out into its own file ([f4b9fd6](https://github.com/wmfs/statebox/commit/f4b9fd69f932ba606fe9e27a5a045e8f17474009))


### 🚨 Tests

* Fixed test state machine name ([05f6c49](https://github.com/wmfs/statebox/commit/05f6c4930e58cc71a370defecd81623613fc8d1f))
* **result-selector:** Task tests with combinations of input, parameters, result selector, result, a ([e28fb63](https://github.com/wmfs/statebox/commit/e28fb63abd731f2dc1b71aa2c20ef0c1be0cd2f3))

# [1.76.0](https://github.com/wmfs/statebox/compare/v1.75.0...v1.76.0) (2020-11-16)


### ✨ Features

* start of Map state (similar to Parallel) ([24eb848](https://github.com/wmfs/statebox/commit/24eb8487a5212ac7fb242c3f85159b14cb0255d2))


### 🐛 Bug Fixes

* It was possible for parallel and map parents states to complete more than once. This would be b ([3a4740b](https://github.com/wmfs/statebox/commit/3a4740bd28183dcdbe388dd113cecbfc016a56f4))
* Process task failure if parallel/map launch fails. ([d12b58d](https://github.com/wmfs/statebox/commit/d12b58d8c0fa0867ad06d83f1977efd6015c36fc))


### 🛠 Builds

* **deps-dev:** bump standard from 16.0.1 to 16.0.2 ([ee698ac](https://github.com/wmfs/statebox/commit/ee698ac0b14253eaf8b72a208ec639d6cdf1dba4))


### 📦 Code Refactoring

* Aligning Map and Parallel ([42662c9](https://github.com/wmfs/statebox/commit/42662c9b42262905b21e5ca3f1d04070a1dadc16))
* Corrected test names ([845278e](https://github.com/wmfs/statebox/commit/845278e4b787dc4b7815bfdaad4e4ae5fa4a263b))
* Minor require tweaking ([f2b1cf0](https://github.com/wmfs/statebox/commit/f2b1cf08a281e918769273d5d21bfb880d25812a))
* Move process out of Map and Parallel into the base and we're done. ([46583e7](https://github.com/wmfs/statebox/commit/46583e75ef63707ac1d053d930943b4ddf900d71))
* Starting to pull out common base for Map and Parallel ([fbcfd58](https://github.com/wmfs/statebox/commit/fbcfd58d9b171905934b773a7c4fff347875ae5c))
* Tweak the map test so the linter passes ([b654469](https://github.com/wmfs/statebox/commit/b6544692d3f56e96f0866b53c28bb85123348166))


### 🚨 Tests

* Extend Map test to use all available Daos ([53c0dcb](https://github.com/wmfs/statebox/commit/53c0dcb21532a55a5e1bd861ff06cd727e489a67))

# [1.75.0](https://github.com/wmfs/statebox/compare/v1.74.0...v1.75.0) (2020-11-12)


### 🛠 Builds

* **deps:** bump [@wmfs](https://github.com/wmfs)/asl-choice-processor from 1.16.0 to 1.17.0 ([c5bfaf0](https://github.com/wmfs/statebox/commit/c5bfaf0dedec8626fc059e4df8ab299d6072ade9))

# [1.74.0](https://github.com/wmfs/statebox/compare/v1.73.0...v1.74.0) (2020-11-09)


### ✨ Features

* **instrinsic-functions:** States.Array ([d724019](https://github.com/wmfs/statebox/commit/d724019e48ae5cb0ff81ab3f32d040b9c4369594))
* **instrinsics:** Start of States.Format function ([cb48f07](https://github.com/wmfs/statebox/commit/cb48f0711897cdf109824fbcbe2105ea6a9a66be))
* **instrinsics:** States.JsonToString ([d84ddef](https://github.com/wmfs/statebox/commit/d84ddef4e4b5d502c5ea21fa3cf59bf60c0edbf7))
* **instrinsics:** States.StringToJson ([ecb74fe](https://github.com/wmfs/statebox/commit/ecb74fea8c270f8e16dc1f6961e43ff95f1a9ca4))
* **instrinsics:** States.StringToJson done ([f0fb332](https://github.com/wmfs/statebox/commit/f0fb332e3faa83dc996192f87c44d7bc4c3d3942))
* **intrinsics:** States.Format error conditions ([7c735d5](https://github.com/wmfs/statebox/commit/7c735d565eb4a112d7ac3e1c8e93c12f911de741))
* Argument parsing ([51d8710](https://github.com/wmfs/statebox/commit/51d8710ae72aa297fdf075c3c78c6ec7f3cf20ed))
* More rigourous call checking ([76fcec2](https://github.com/wmfs/statebox/commit/76fcec2cef7e4c29cf1b123872d2d95f42fd917e))
* Start on function argument parsing ([6af3243](https://github.com/wmfs/statebox/commit/6af32431a9aa68320c63f09e50bcc2b2ac2fa384))


### 🐛 Bug Fixes

* **input-path-handler:** Parse out and start to evaluate intrinsic functions ([f38f920](https://github.com/wmfs/statebox/commit/f38f920170bd670763cd760b4c25d266bbd627bd))
* **input-path-handler:** Starting to extend tokeniser to handle instrinsics ([cec942b](https://github.com/wmfs/statebox/commit/cec942b30a2081aa0b18a6e8ea7beea3b680fbdf))
* **input-path-handler:** tokenise functions with a single parameter ([99ccfbe](https://github.com/wmfs/statebox/commit/99ccfbeb29603f7df7003db217bdca847cbb48de))
* **input-path-handler:** tokenise functions with multiple parameters ([b372981](https://github.com/wmfs/statebox/commit/b3729817d81de1ade255fa98047a49eb4e1ed2d6))
* **instrinsics:** corrected string regex ([6e8eddb](https://github.com/wmfs/statebox/commit/6e8eddb3518296a20adef5739b45c91103a1323c))
* **instrinsics:** Extend parameter parsing to evaluate path expressions ([7be262f](https://github.com/wmfs/statebox/commit/7be262ffda423654ffd26be3bb112135fdd67598))
* **instrinsics:** Tweak instrinsic function rule, so they can appear in the parameter list ([502c150](https://github.com/wmfs/statebox/commit/502c15078a6511c9b64d202cc2edc97726b29c80))
* **intrinsics:** Escape sequences in States.Format ([65335c4](https://github.com/wmfs/statebox/commit/65335c4fafdb1d595d505c2dd918d0d0dd611505))
* **intrinsics:** JsonToString parameter validation ([e25c123](https://github.com/wmfs/statebox/commit/e25c12386b22f38e80724047eeb5806197b81548))
* **intrinsics:** Tokenise strings with escape sequences correctly ([3fca040](https://github.com/wmfs/statebox/commit/3fca0405d51002c53e6c5cc92ec7b13437b11abf))
* Format null values ([5916eb3](https://github.com/wmfs/statebox/commit/5916eb3199f4107abe879a39dcef48c55c0bc09e))
* More work on argument parsing ([643ca39](https://github.com/wmfs/statebox/commit/643ca39110b874b2f02c792694c8d2e7540e1834))
* Multiple substitutions, substitution at start and at end ([d059584](https://github.com/wmfs/statebox/commit/d0595845f57c77c8b7bd7d4daa831242d608ae92))
* Parse multiple arguments separated by , ([2c892d4](https://github.com/wmfs/statebox/commit/2c892d4185a293278417be493b6e55034c734773))
* Strip extraneous whitespace while tokenising arguments ([c75d406](https://github.com/wmfs/statebox/commit/c75d4066c0cbf117d08a59465605fe29ef7fc2d2))
* **State.Format:** more wrong number of arguments tests ([f1419a2](https://github.com/wmfs/statebox/commit/f1419a2399d4331eb5fbd0982c959f3bd09035d3))
* **States.Format:** validate number of arguments ([bc9e68f](https://github.com/wmfs/statebox/commit/bc9e68f5b0c3c2710d123672128bf52ea6b7045d))
* Simple value substitution ([2d06029](https://github.com/wmfs/statebox/commit/2d0602928b5c6e6e33c298502f9c04eebe4143b0))


### 🛠 Builds

* **deps-dev:** bump codecov from 3.8.0 to 3.8.1 ([2560e3a](https://github.com/wmfs/statebox/commit/2560e3a5d2545577cf670b02568b56a048fbbbd6))
* **deps-dev:** bump mocha from 8.2.0 to 8.2.1 ([2ac8e6e](https://github.com/wmfs/statebox/commit/2ac8e6e275ee877642d3833d076adbc31c6a533a))
* **deps-dev:** bump semantic-release from 17.2.1 to 17.2.2 ([cbcc88f](https://github.com/wmfs/statebox/commit/cbcc88f0c8ba13b4ce8436d89e941d47b1807f4c))
* **deps-dev:** bump standard from 15.0.1 to 16.0.0 ([d7bb9d5](https://github.com/wmfs/statebox/commit/d7bb9d5f15da4885c46fe054a69d0819b30f505a))
* **deps-dev:** bump standard from 16.0.0 to 16.0.1 ([ad043ba](https://github.com/wmfs/statebox/commit/ad043ba92f43ca4e6a8ddccb4a85fb4eecda1dc2))


### 📦 Code Refactoring

* Changed intrinsic-function fixture name ([1930afb](https://github.com/wmfs/statebox/commit/1930afb81527d53930f6cb090495618a873becd6))
* **input-path-handler:** Use tokenizr when evaluating Path expressions ([f7d227f](https://github.com/wmfs/statebox/commit/f7d227f1174d3dc9597b7be77262352dcc5934b1))
* **input-path-selector:** Renamed ctx to input - matches spec text better ([fc3e681](https://github.com/wmfs/statebox/commit/fc3e68191ca360bdabe2644e137f6c3c5c9f9fd0))
* **instrinsics:** Convert strings to values after tokenisation, instead of during ([16bc45f](https://github.com/wmfs/statebox/commit/16bc45f2a3da0df8316417bee207d143a20ea422))
* **instrinsics:** jiggled test descriptions a little ([2fe5cdf](https://github.com/wmfs/statebox/commit/2fe5cdfe7ae80ba327da2d0c3f177101b8817f0b))
* **intrinsics:** States.Format error handling ([c4d893a](https://github.com/wmfs/statebox/commit/c4d893a39c10920d1f4dd191ed8fc4e32e10bcd7))
* **intrinsics:** StringToJson parameter validation ([b14391e](https://github.com/wmfs/statebox/commit/b14391e0f96b530eaf62811d2ae5ac75864630c3))
* Hook States.Format implementation into input path handler ([944018b](https://github.com/wmfs/statebox/commit/944018b6945d4a4fe9da3eaf8f26ce1aaab1b20a))
* Move instrinics subdirectory under state-types ([92207a6](https://github.com/wmfs/statebox/commit/92207a692ef68fba394d78090e364f6fa54943f2))


### 🚨 Tests

* **failing:** Nested instrinsic tokenising tests ([9103b64](https://github.com/wmfs/statebox/commit/9103b64d80b1d22abee7520c686ff5aa6cf2e0e4))
* **failing:** Nested intrinsic function calls ([9eb38f4](https://github.com/wmfs/statebox/commit/9eb38f4406c9027a2d335583ad2053d706cd63b7))
* **intrinsics:** Extra JsonToString state machine tests ([00a9f48](https://github.com/wmfs/statebox/commit/00a9f48fde41d514918430aa3da0cfaf5be00b04))
* **intrinsics:** More State.Format tests ([41b1ca5](https://github.com/wmfs/statebox/commit/41b1ca5af17dc6727650ad48bc8159968abdc729))
* **intrinsics:** States.Array state machine tests ([c374b5b](https://github.com/wmfs/statebox/commit/c374b5bd0c20741f4f293b899b04095366171836))
* **intrinsics:** States.JsonToString state machine tests ([cbad475](https://github.com/wmfs/statebox/commit/cbad475d81d509aa18ccad961fcc115147dfc67b))
* Combine instrinsics tests into a single test file ([a6106ae](https://github.com/wmfs/statebox/commit/a6106aed41878b14963f8797d9ce009f0ff2d07d))


### 💎 Styles

* Lint fix ([63b4ae4](https://github.com/wmfs/statebox/commit/63b4ae496e458653f8a3e380365ecdc35fe20d38))

# [1.73.0](https://github.com/wmfs/statebox/compare/v1.72.0...v1.73.0) (2020-10-28)


### ✨ Features

* attempt at intrinsic functions in Parameters ([b4d68f3](https://github.com/wmfs/statebox/commit/b4d68f3d473c5422061f9acf3e8048dfa32e37f2))


### 📦 Code Refactoring

* check if expression is intrinsic function ([21b7c78](https://github.com/wmfs/statebox/commit/21b7c7873e0265a552739de6294fcb178d3f66ff))


### 🚨 Tests

* clearer test results ([7344d46](https://github.com/wmfs/statebox/commit/7344d466ecbe4fb8a62a42cb0147f31d97d19714))


### 💎 Styles

* standard fix ([9a7e097](https://github.com/wmfs/statebox/commit/9a7e097ae1052e208038b6ffe05b6eaf6e0a734d))

# [1.72.0](https://github.com/wmfs/statebox/compare/v1.71.0...v1.72.0) (2020-10-28)


### 🛠 Builds

* **deps:** bump uuid from 7.0.3 to 8.3.1 ([9f0c463](https://github.com/wmfs/statebox/commit/9f0c463891361170bf55fb7b2823e6f69c81258b))
* **deps-dev:** bump axios from 0.20.0 to 0.21.0 ([43c1bd7](https://github.com/wmfs/statebox/commit/43c1bd72ec726878dda2ee71b2793c47c4759572))
* **deps-dev:** bump codecov from 3.7.2 to 3.8.0 ([52f0a89](https://github.com/wmfs/statebox/commit/52f0a89daabcf388784f07248edcfeec3100f1bd))
* **deps-dev:** bump mocha from 8.1.3 to 8.2.0 ([b0406aa](https://github.com/wmfs/statebox/commit/b0406aaefc6f5289467cc71480c42843b4a38016))
* **deps-dev:** bump semantic-release from 17.1.2 to 17.2.0 ([3826984](https://github.com/wmfs/statebox/commit/38269848a61ddc5c77fabe0eebc81af1d17f6c5b))
* **deps-dev:** bump semantic-release from 17.2.0 to 17.2.1 ([60537b4](https://github.com/wmfs/statebox/commit/60537b41c3c0f410f4d2b20c95f6c81cb17ba91b))
* **deps-dev:** bump standard from 14.3.4 to 15.0.0 ([9542616](https://github.com/wmfs/statebox/commit/95426164f691f9a8c8ebafaaf3242da11d7c17f1))
* **dev-deps:** Bump standard from 15.0.0 →  15.0.1 ([04a40d4](https://github.com/wmfs/statebox/commit/04a40d4802face6fe88c8a01223dcb2fbfbf2a3d))


### ⚙️ Continuous Integrations

* **circle:** add parallelism for unit tests [ch2766] ([14316b8](https://github.com/wmfs/statebox/commit/14316b83d81aec9795f6829ebc916f7036735720))
* **circle:** authenticate Docker image pull [ch2767] ([f99234d](https://github.com/wmfs/statebox/commit/f99234dedd079312a47db4844d260e4734a25045))
* **circle:** cache dependencies [ch2770] ([8a6521c](https://github.com/wmfs/statebox/commit/8a6521c45ac30bbfe77eb9657537cbb2459857dc))
* **circle:** separate linting job [ch1009] ([b79500e](https://github.com/wmfs/statebox/commit/b79500e26bfe0cc521ee2594f853607abfc78ca4))
* **circle:** update build environment variable context name [ch2771] ([7f62f1d](https://github.com/wmfs/statebox/commit/7f62f1dd71821b4b02d407d99b58dab2e8a14458))

# [1.71.0](https://github.com/wmfs/statebox/compare/v1.70.0...v1.71.0) (2020-09-28)


### 🛠 Builds

* **deps:** bump debug from 4.1.1 to 4.2.0 ([e578478](https://github.com/wmfs/statebox/commit/e578478c82523c49759f4013d7b1be44a845c88e))
* **deps-dev:** bump cz-conventional-changelog from 3.2.0 to 3.2.1 ([f9f5ff8](https://github.com/wmfs/statebox/commit/f9f5ff8b36c3ab9cf4b15f317f7009919ef7a15a))
* **deps-dev:** bump cz-conventional-changelog from 3.2.1 to 3.3.0 ([25c8719](https://github.com/wmfs/statebox/commit/25c8719e10cde369eb19b54d0fb772fe687d6f89))
* **deps-dev:** bump mocha from 8.1.1 to 8.1.2 ([4151296](https://github.com/wmfs/statebox/commit/41512964d98652b915aa4f211bdd52b651ba42db))
* **deps-dev:** bump mocha from 8.1.2 to 8.1.3 ([85191aa](https://github.com/wmfs/statebox/commit/85191aa51fea4bf61ac530d633a9f3a37f726d56))
* **deps-dev:** bump semantic-release from 17.1.1 to 17.1.2 ([07c3d32](https://github.com/wmfs/statebox/commit/07c3d328265374926732c574c1b2897338bdfb64))

# [1.70.0](https://github.com/wmfs/statebox/compare/v1.69.0...v1.70.0) (2020-08-24)


### 🛠 Builds

* **deps:** bump [@wmfs](https://github.com/wmfs)/asl-choice-processor from 1.15.0 to 1.16.0 ([69fcc28](https://github.com/wmfs/statebox/commit/69fcc28a1710bf4ae1cfc32cf361cecec8a07655))

# [1.69.0](https://github.com/wmfs/statebox/compare/v1.68.0...v1.69.0) (2020-08-24)


### 🛠 Builds

* **deps:** bump luxon from 1.24.1 to 1.25.0 ([d2a8725](https://github.com/wmfs/statebox/commit/d2a87255e429625ef0dcecf15e2f9f17f09ee578))
* **deps-dev:** bump axios from 0.19.2 to 0.20.0 ([41c7892](https://github.com/wmfs/statebox/commit/41c7892210ef55074bf9e28c1a5ca28071f0311e))

# [1.68.0](https://github.com/wmfs/statebox/compare/v1.67.0...v1.68.0) (2020-08-17)


### 🛠 Builds

* **deps:** bump lodash from 4.17.19 to 4.17.20 ([32f79b2](https://github.com/wmfs/statebox/commit/32f79b247351cf30424385b458a30ecbbc6f40fa))
* **deps-dev:** bump codecov from 3.7.0 to 3.7.1 ([f11b57b](https://github.com/wmfs/statebox/commit/f11b57b64c2cb76c0d32d090b24b8dd2b8469cd5))
* **deps-dev:** bump codecov from 3.7.1 to 3.7.2 ([9f558b4](https://github.com/wmfs/statebox/commit/9f558b4ccb17b49609b7a5ef5051114bf51430f3))
* **deps-dev:** bump mocha from 8.0.1 to 8.1.0 ([78c714a](https://github.com/wmfs/statebox/commit/78c714a3a10cd1f643c26e6851f372580c74b386))
* **deps-dev:** bump mocha from 8.1.0 to 8.1.1 ([92d4c0b](https://github.com/wmfs/statebox/commit/92d4c0b44dd534c8c566f33f40bf4a6f149df844))


### ⚙️ Continuous Integrations

* **circle:** separate lint job [ch1009] ([c5e9a0a](https://github.com/wmfs/statebox/commit/c5e9a0a7046dd4fc2546299151430b99ad96ac24))

# [1.67.0](https://github.com/wmfs/statebox/compare/v1.66.0...v1.67.0) (2020-07-16)


### 🛠 Builds

* **deps:** bump [@wmfs](https://github.com/wmfs)/asl-choice-processor from 1.14.0 to 1.15.0 ([6d31370](https://github.com/wmfs/statebox/commit/6d313705f3ac1dd9a9496a7e2246da1734676c8e))

# [1.66.0](https://github.com/wmfs/statebox/compare/v1.65.0...v1.66.0) (2020-07-13)


### 🛠 Builds

* **deps:** bump lodash from 4.17.15 to 4.17.19 ([88f5b33](https://github.com/wmfs/statebox/commit/88f5b337fc29e901027735b39d1d2d236f446c7f))
* **deps-dev:** bump codecov from 3.6.5 to 3.7.0 ([2427476](https://github.com/wmfs/statebox/commit/2427476cc36564c9b5a4b3bd71470d96646d4bea))
* **deps-dev:** bump mocha from 7.1.2 to 7.2.0 ([37a89c4](https://github.com/wmfs/statebox/commit/37a89c4ca4627fac345bb2fc15cbc05d153b1762))
* **deps-dev:** bump mocha from 7.2.0 to 8.0.1 ([0e57fde](https://github.com/wmfs/statebox/commit/0e57fde2d055ad6e6676139196033880ac6b6307))
* **deps-dev:** bump nyc from 15.0.1 to 15.1.0 ([2d4916d](https://github.com/wmfs/statebox/commit/2d4916d36b7b4b3cd6491ced6b23c9e7646d486f))
* **deps-dev:** bump semantic-release from 17.0.7 to 17.0.8 ([ebb4a4d](https://github.com/wmfs/statebox/commit/ebb4a4d6f8e4d1a2133eb1581cf62dc1ac896d78))
* **deps-dev:** bump semantic-release from 17.0.8 to 17.1.0 ([ae6cd1d](https://github.com/wmfs/statebox/commit/ae6cd1d84b80b8c11ea15e6bd273cece1a4b8a3e))
* **deps-dev:** bump semantic-release from 17.1.0 to 17.1.1 ([f0db8b7](https://github.com/wmfs/statebox/commit/f0db8b7aca286f4bbd63906ea33e308ea306f2bf))
* **deps-dev:** bump standard from 14.3.3 to 14.3.4 ([399c7e6](https://github.com/wmfs/statebox/commit/399c7e6185074384968c905611a8a06829d6d024))


### ⚙️ Continuous Integrations

* **circle:** use updated circle node image [skip ci] ([ea69aa2](https://github.com/wmfs/statebox/commit/ea69aa21faeaf69884781917a4cbf62310bf4fe8))

# [1.65.0](https://github.com/wmfs/statebox/compare/v1.64.2...v1.65.0) (2020-05-11)


### 🛠 Builds

* **deps:** bump luxon from 1.23.0 to 1.24.1 ([c922867](https://github.com/wmfs/statebox/commit/c9228674cab9e3a5cd5b04c47ed41ebdae76d359))
* **deps-dev:** bump cz-conventional-changelog from 3.1.0 to 3.2.0 ([6d08614](https://github.com/wmfs/statebox/commit/6d08614575f4e5c100a0844f5f32375e05db464a))
* **deps-dev:** bump mocha from 7.1.1 to 7.1.2 ([6aa478c](https://github.com/wmfs/statebox/commit/6aa478c441791a85fd9e4a817146f0d7de5b8e7b))
* **deps-dev:** bump semantic-release from 17.0.6 to 17.0.7 ([5054eb1](https://github.com/wmfs/statebox/commit/5054eb144cf5ed2f639890c0e0fdfadc8cfef96a))

## [1.64.2](https://github.com/wmfs/statebox/compare/v1.64.1...v1.64.2) (2020-04-21)


### 🐛 Bug Fixes

* Content.sendTaskHeartbeat should return the updated execution description. ([68bdef8](https://github.com/wmfs/statebox/commit/68bdef8d651c8b7a8f0558f089a3365754cfd583))
* Rework StateMachine.runState to eliminate callback ([a9e2c07](https://github.com/wmfs/statebox/commit/a9e2c07f8703634ab1e305d800ace9a56e841793))


### 📦 Code Refactoring

* Can make statebox const rather than let ([ae23f0a](https://github.com/wmfs/statebox/commit/ae23f0a50a92d09cb3ae37302fe263be535b21c0))

## [1.64.1](https://github.com/wmfs/statebox/compare/v1.64.0...v1.64.1) (2020-04-20)


### 🐛 Bug Fixes

* Don't pass callback parameter to init methods ([6a43356](https://github.com/wmfs/statebox/commit/6a43356564799dd50c61cba11fdad22e5bcfcf17))
* Removed unimplemented statebox.listExecutions method ([e2f6395](https://github.com/wmfs/statebox/commit/e2f63955430d35f320b71a7a1c4bb0307694d973))
* **deps:** Remove async dependency. Not used. ([3e30f54](https://github.com/wmfs/statebox/commit/3e30f547c5e55fd0ebe959fb2cd7f05a5471cccd))
* **deps:** Removed unused deepmerge dependency ([289c785](https://github.com/wmfs/statebox/commit/289c78591cf94fc2d8b6e6441761aeee35b9c106))


### 🛠 Builds

* **deps-dev:** bump semantic-release from 17.0.4 to 17.0.5 ([1e2fd43](https://github.com/wmfs/statebox/commit/1e2fd4342968bf49ad4fbdacff9a8ef281848972))
* **deps-dev:** bump semantic-release from 17.0.5 to 17.0.6 ([f8d3104](https://github.com/wmfs/statebox/commit/f8d3104470de7ce508fdbe791461f3b7de8245d2))


### 📦 Code Refactoring

* Use constant rather than literal ([0d420a4](https://github.com/wmfs/statebox/commit/0d420a4c470c203ec8ef370a84bf910155d9c30e))


### 🚨 Tests

* Align class names with state resource filenames ([3f746b1](https://github.com/wmfs/statebox/commit/3f746b19724cf828ebe932a79e7b4d246c43191f))
* Remove redundant init methods from test state resources ([7d844de](https://github.com/wmfs/statebox/commit/7d844de931631ebc4ba5a91d12be045e57ecd4a4))

# [1.64.0](https://github.com/wmfs/statebox/compare/v1.63.0...v1.64.0) (2020-04-05)


### 🛠 Builds

* **deps:** bump luxon from 1.22.2 to 1.23.0 ([85d7a1c](https://github.com/wmfs/statebox/commit/85d7a1c7b28138df9f6cc3a95b71af220f886709))
* **deps-dev:** bump nyc from 15.0.0 to 15.0.1 ([ea1c6dd](https://github.com/wmfs/statebox/commit/ea1c6dd1f02250c63c56955b7c31aa9ed821fc9c))

# [1.63.0](https://github.com/wmfs/statebox/compare/v1.62.0...v1.63.0) (2020-04-02)


### 🛠 Builds

* **deps:** bump uuid from 7.0.2 to 7.0.3 ([9049071](https://github.com/wmfs/statebox/commit/90490715379cf1ee87a860829bf6fb23ae72b3a9))


### ⚙️ Continuous Integrations

* **circle:** add context env var config to config.yml ([74067bd](https://github.com/wmfs/statebox/commit/74067bd55f1208d7400200b3b21f8eff0cdeb2ab))

# [1.62.0](https://github.com/wmfs/statebox/compare/v1.61.1...v1.62.0) (2020-03-29)


### ✨ Features

* Add sendTaskLastHeartbeat ([09c9a7c](https://github.com/wmfs/statebox/commit/09c9a7c9e0fdd6541291fdd9cb6c272bcd4de804))


### 🛠 Builds

* **deps:** bump async from 3.1.1 to 3.2.0 ([393929c](https://github.com/wmfs/statebox/commit/393929cd1f5415eedbd14760c1768117bede42ee))
* **deps:** bump boom from 7.3.0 to [@hapi](https://github.com/hapi)/boom 9.1.0 ([bd1c57d](https://github.com/wmfs/statebox/commit/bd1c57da4faab6608637bfb8e95115acc9e40a7f))
* **deps:** bump luxon from 1.22.0 to 1.22.2 ([faf821b](https://github.com/wmfs/statebox/commit/faf821b4593e0f9d5091ce699bd4ac32f6be4660))
* **deps:** bump uuid from 7.0.1 to 7.0.2 ([9e3e1a1](https://github.com/wmfs/statebox/commit/9e3e1a16fc3c1ce1424599a0397aacdb586b27ac))
* **deps:** Remove request, replace with axios ([f6802ff](https://github.com/wmfs/statebox/commit/f6802ff6f7ed0d11ebd6027d8dd41d1c84115126))
* **deps-dev:** bump [@semantic-release](https://github.com/semantic-release)/changelog from 5.0.0 to 5.0.1 ([ca41284](https://github.com/wmfs/statebox/commit/ca412844f805e04e76ed784dff7256e7ff085c4e))
* **deps-dev:** bump mocha from 7.1.0 to 7.1.1 ([95f6232](https://github.com/wmfs/statebox/commit/95f6232c1abd4b6a1d2db663571b22a216bd12df))
* **deps-dev:** bump standard from 14.3.1 to 14.3.2 ([b5fe9d4](https://github.com/wmfs/statebox/commit/b5fe9d41172a27af2b628480d3f9d8ccf2862c58))
* **deps-dev:** bump standard from 14.3.2 to 14.3.3 ([791dd9a](https://github.com/wmfs/statebox/commit/791dd9a90a48ece17ca5fda21f6e29ee7881eb28))

## [1.61.1](https://github.com/wmfs/statebox/compare/v1.61.0...v1.61.1) (2020-03-09)


### 🐛 Bug Fixes

* Corrected uuid require for version 7.* ([5d134ae](https://github.com/wmfs/statebox/commit/5d134ae4d77fabee53ae46ec58caf0cf5fc7687f))


### 🛠 Builds

* **deps-dev:** bump conventional-changelog-metahub from 4.0.0 to 4.0.1 ([ec3ebbc](https://github.com/wmfs/statebox/commit/ec3ebbc58b56d5c7e55763d4eef87135f30fb6d9))
* **deps-dev:** bump mocha from 7.0.1 to 7.1.0 ([8074214](https://github.com/wmfs/statebox/commit/80742141c37acb50f652c2895eec8491a73203b1))

# [1.61.0](https://github.com/wmfs/statebox/compare/v1.60.0...v1.61.0) (2020-02-26)


### 🛠 Builds

* **deps:** bump uuid from 3.4.0 to 7.0.1 ([5fdd8bf](https://github.com/wmfs/statebox/commit/5fdd8bfc1b138be4229d8d91a58751105efa7149))
* **deps-dev:** bump [@semantic-release](https://github.com/semantic-release)/changelog from 3.0.6 to 5.0.0 ([15449aa](https://github.com/wmfs/statebox/commit/15449aaa7c615e6a092bd19a7ab25298327bf901))
* **deps-dev:** bump [@semantic-release](https://github.com/semantic-release)/git from 7.0.18 to 9.0.0 ([15b18d0](https://github.com/wmfs/statebox/commit/15b18d0d73c66fc143ee98dfbe8d4b8a17e85cc4))
* **deps-dev:** bump codecov from 3.6.2 to 3.6.3 ([d426fba](https://github.com/wmfs/statebox/commit/d426fbaaafce18875285a2a40639589d92071384))
* **deps-dev:** bump codecov from 3.6.3 to 3.6.4 ([97a9066](https://github.com/wmfs/statebox/commit/97a906680d50983191f6eed30edb7273f15a90f5))
* **deps-dev:** bump codecov from 3.6.4 to 3.6.5 ([8b4f5ff](https://github.com/wmfs/statebox/commit/8b4f5ff011b335645f796db32e7196f7215ba23f))
* **deps-dev:** bump cz-conventional-changelog from 3.0.2 to 3.1.0 ([eac7b09](https://github.com/wmfs/statebox/commit/eac7b09009025a4b9d19414a75cafeb0741411e2))
* **deps-dev:** bump request from 2.88.0 to 2.88.2 ([e5104dd](https://github.com/wmfs/statebox/commit/e5104dd23359eebcdc0252673d11923ce403e08a))
* **deps-dev:** bump semantic-release from 15.14.0 to 17.0.4 ([7479e65](https://github.com/wmfs/statebox/commit/7479e65541e49fa283b70727f9d5a49ef83d0a08))

# [1.60.0](https://github.com/wmfs/statebox/compare/v1.59.0...v1.60.0) (2020-01-27)


### 🛠 Builds

* **deps:** bump deepmerge from 3.3.0 to 4.2.2 ([76f358f](https://github.com/wmfs/statebox/commit/76f358fb8360fd70d54cddaf5501b0b9a378c493))

# [1.59.0](https://github.com/wmfs/statebox/compare/v1.58.0...v1.59.0) (2020-01-27)


### 🛠 Builds

* **deps:** bump async from 3.1.0 to 3.1.1 ([f08f0a6](https://github.com/wmfs/statebox/commit/f08f0a6c383fab743ece4e1a35bf5773a79543d9))
* **deps:** bump luxon from 1.21.3 to 1.22.0 ([6bd3d93](https://github.com/wmfs/statebox/commit/6bd3d93434f795ce7d7c2ace5500202995f4f5e4))
* **deps-dev:** bump codecov from 3.6.1 to 3.6.2 ([7148545](https://github.com/wmfs/statebox/commit/714854504c6b674fd3a1be8e083288565e27bfd1))
* **deps-dev:** bump mocha from 7.0.0 to 7.0.1 ([94234c4](https://github.com/wmfs/statebox/commit/94234c4f82153e62357aa1b034678a3fe4649ef9))
* **deps-dev:** update standard requirement from 12.0.1 to 14.3.1 ([b2a6649](https://github.com/wmfs/statebox/commit/b2a6649f9c633f4ac571fc25642d141e6b91d20c))


### 💎 Styles

* Do not access Object.prototype method 'hasOwnProperty' from target object ([355175a](https://github.com/wmfs/statebox/commit/355175aa629cddc53481104d7e6b7714e65f028e))
* standard --fix ([e03d74c](https://github.com/wmfs/statebox/commit/e03d74c3eb7940e802c00623e4293d21d0161142))

# [1.58.0](https://github.com/wmfs/statebox/compare/v1.57.0...v1.58.0) (2020-01-22)


### 🛠 Builds

* **deps:** bump uuid from 3.3.3 to 3.4.0 ([4475c03](https://github.com/wmfs/statebox/commit/4475c0312ee3f360437a741e5c4efbe5f1843f7b))
* **deps-dev:** bump conventional-changelog-metahub from 3.0.0 to 4.0.0 ([9b9c617](https://github.com/wmfs/statebox/commit/9b9c617a63bd697e399421a73854c961916a6433))

# [1.57.0](https://github.com/wmfs/statebox/compare/v1.56.0...v1.57.0) (2020-01-08)


### 🛠 Builds

* **deps:** update uuid requirement from 3.3.2 to 3.3.3 ([97b65fc](https://github.com/wmfs/statebox/commit/97b65fcaf00261a24078d85a2f0628b758ca4702))

# [1.56.0](https://github.com/wmfs/statebox/compare/v1.55.0...v1.56.0) (2020-01-07)


### 🛠 Builds

* **deps:** bump dottie from 2.0.1 to 2.0.2 ([b63be9c](https://github.com/wmfs/statebox/commit/b63be9cf65cff0747425020c6b055a34e034b447))

# [1.55.0](https://github.com/wmfs/statebox/compare/v1.54.4...v1.55.0) (2020-01-07)


### 🛠 Builds

* **deps:** bump luxon from 1.16.0 to 1.21.3 ([83f0213](https://github.com/wmfs/statebox/commit/83f0213bd195ca166818e1d94c57faf72f4c7c0e))
* **deps-dev:** add request dependency ([bae682f](https://github.com/wmfs/statebox/commit/bae682ff991c9a7ccc7fab88c18c0ea69313edca))
* **deps-dev:** bump mocha from 6.2.2 to 7.0.0 ([6f7de71](https://github.com/wmfs/statebox/commit/6f7de71d9dbb5b2297be65a36de45e457d44f724))
* **deps-dev:** bump packages ([2f6a9f5](https://github.com/wmfs/statebox/commit/2f6a9f5cf22d5139df3a85f5089ae7bb29950a62))

## [1.54.4](https://github.com/wmfs/statebox/compare/v1.54.3...v1.54.4) (2019-11-14)


### 🐛 Bug Fixes

* Deep merge the update with existing context in setTaskHeartbeat ([](https://github.com/wmfs/statebox/commit/8972da5))

## [1.54.3](https://github.com/wmfs/statebox/compare/v1.54.2...v1.54.3) (2019-11-07)


### 🐛 Bug Fixes

* Fix sendTaskHeartbeat so it respects resultPath and outputPath. ([](https://github.com/wmfs/statebox/commit/c958a5c))

## [1.54.2](https://github.com/wmfs/statebox/compare/v1.54.1...v1.54.2) (2019-11-07)


### 🐛 Bug Fixes

* Signal COMPLETED properly from failed executions. ([](https://github.com/wmfs/statebox/commit/625ca2b))

## [1.54.1](https://github.com/wmfs/statebox/compare/v1.54.0...v1.54.1) (2019-11-07)


### 🐛 Bug Fixes

* Don't explode if we ask for a non-existant execution description ([](https://github.com/wmfs/statebox/commit/c6af563))


### 🛠 Builds

* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/changelog requirement ([](https://github.com/wmfs/statebox/commit/c39d673))
* **deps-dev:** update cz-conventional-changelog requirement ([](https://github.com/wmfs/statebox/commit/12957b2))
* **deps-dev:** update mocha requirement from 6.1.4 to 6.2.0 ([](https://github.com/wmfs/statebox/commit/9967e58))
* **deps-dev:** update semantic-release requirement ([](https://github.com/wmfs/statebox/commit/48c248c))

# [1.54.0](https://github.com/wmfs/statebox/compare/v1.53.0...v1.54.0) (2019-09-09)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([2e7d775](https://github.com/wmfs/statebox/commit/2e7d775))

# [1.53.0](https://github.com/wmfs/statebox/compare/v1.52.0...v1.53.0) (2019-09-09)


### 🛠 Builds

* **deps:** update lodash requirement from 4.17.14 to 4.17.15 ([340c77f](https://github.com/wmfs/statebox/commit/340c77f))

# [1.52.0](https://github.com/wmfs/statebox/compare/v1.51.0...v1.52.0) (2019-07-11)


### 🛠 Builds

* **deps:** update lodash requirement from 4.17.11 to 4.17.14 ([7566571](https://github.com/wmfs/statebox/commit/7566571))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement ([7d11f6f](https://github.com/wmfs/statebox/commit/7d11f6f))
* **deps-dev:** update nyc requirement from 13.2.0 to 14.1.1 ([7c433c7](https://github.com/wmfs/statebox/commit/7c433c7))
* **deps-dev:** update semantic-release requirement ([e0b2754](https://github.com/wmfs/statebox/commit/e0b2754))


### 📚 Documentation

* Add CircleCI badge ([cda57d2](https://github.com/wmfs/statebox/commit/cda57d2))


### ⚙️ Continuous Integrations

* **circle:** Add CircleCI config ([8eff1ac](https://github.com/wmfs/statebox/commit/8eff1ac))
* **travis:** Remove Travis config ([0febd00](https://github.com/wmfs/statebox/commit/0febd00))

# [1.51.0](https://github.com/wmfs/statebox/compare/v1.50.0...v1.51.0) (2019-06-27)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([76886be](https://github.com/wmfs/statebox/commit/76886be))

# [1.50.0](https://github.com/wmfs/statebox/compare/v1.49.0...v1.50.0) (2019-06-26)


### 🛠 Builds

* **deps:** update async requirement from 2.6.1 to 3.1.0 ([d2f981c](https://github.com/wmfs/statebox/commit/d2f981c))
* **deps:** update deepmerge requirement from 3.1.0 to 3.3.0 ([03cd25d](https://github.com/wmfs/statebox/commit/03cd25d))
* **deps:** update jsonpath requirement from 1.0.0 to 1.0.2 ([83a098a](https://github.com/wmfs/statebox/commit/83a098a))
* **deps:** update luxon requirement from 1.11.1 to 1.16.0 ([39e85c9](https://github.com/wmfs/statebox/commit/39e85c9))
* **deps-dev:** update mocha requirement from 5.2.0 to 6.1.4 ([55af55f](https://github.com/wmfs/statebox/commit/55af55f))
* **deps-dev:** update request-promise-native requirement ([91ec293](https://github.com/wmfs/statebox/commit/91ec293))
* **deps-dev:** update semantic-release requirement ([5949955](https://github.com/wmfs/statebox/commit/5949955))

# [1.49.0](https://github.com/wmfs/statebox/compare/v1.48.1...v1.49.0) (2019-04-03)


### ✨ Features

* try adding indexes to executions model ([9aceceb](https://github.com/wmfs/statebox/commit/9aceceb))

## [1.48.1](https://github.com/wmfs/statebox/compare/v1.48.0...v1.48.1) (2019-03-28)


### 🐛 Bug Fixes

* When a statemachine completes we always want to fire any callback ([0f97a08](https://github.com/wmfs/statebox/commit/0f97a08))

# [1.48.0](https://github.com/wmfs/statebox/compare/v1.47.3...v1.48.0) (2019-03-27)


### ✨ Features

* expose canBeStartedOffline property in statebox ([edeeb05](https://github.com/wmfs/statebox/commit/edeeb05))

## [1.47.3](https://github.com/wmfs/statebox/compare/v1.47.2...v1.47.3) (2019-03-21)


### 🐛 Bug Fixes

* Don't fail if a parameter extracted value path doesn't match. ([8cfde9f](https://github.com/wmfs/statebox/commit/8cfde9f))

## [1.47.2](https://github.com/wmfs/statebox/compare/v1.47.1...v1.47.2) (2019-03-21)


### 🐛 Bug Fixes

* revert logs as the issue is not here ([a6731c9](https://github.com/wmfs/statebox/commit/a6731c9))

## [1.47.1](https://github.com/wmfs/statebox/compare/v1.47.0...v1.47.1) (2019-03-21)


### 🐛 Bug Fixes

* added a console log for checking something on dev ([b6f17b5](https://github.com/wmfs/statebox/commit/b6f17b5))

# [1.47.0](https://github.com/wmfs/statebox/compare/v1.46.0...v1.47.0) (2019-03-20)


### ✨ Features

* ModuleResources no longer need to take a callback, and maybe async. ([1f79e18](https://github.com/wmfs/statebox/commit/1f79e18))

# [1.46.0](https://github.com/wmfs/statebox/compare/v1.45.0...v1.46.0) (2019-03-19)


### ✨ Features

* include instigatorsGroup, if instigators has user ([36f27a1](https://github.com/wmfs/statebox/commit/36f27a1))


### ⚙️ Continuous Integrations

* Update travis.yml ([528fc78](https://github.com/wmfs/statebox/commit/528fc78))

# [1.45.0](https://github.com/wmfs/statebox/compare/v1.44.2...v1.45.0) (2019-02-08)


### 🛠 Builds

* **deps:** update debug requirement from 4.1.0 to 4.1.1 ([109ce1b](https://github.com/wmfs/statebox/commit/109ce1b))
* **deps:** update deepmerge requirement from 3.0.0 to 3.1.0 ([a89f407](https://github.com/wmfs/statebox/commit/a89f407))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/changelog requirement ([0495115](https://github.com/wmfs/statebox/commit/0495115))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement ([1dd5230](https://github.com/wmfs/statebox/commit/1dd5230))
* **deps-dev:** update semantic-release requirement ([6256e70](https://github.com/wmfs/statebox/commit/6256e70))


### ♻️ Chores

* **deps:** update luxon requirement from 1.8.2 to 1.11.1 ([5f02149](https://github.com/wmfs/statebox/commit/5f02149))
* **deps-dev:** update nyc requirement from 13.1.0 to 13.2.0 ([f4fc98a](https://github.com/wmfs/statebox/commit/f4fc98a))

## [1.44.2](https://github.com/wmfs/statebox/compare/v1.44.1...v1.44.2) (2019-02-08)


### 🐛 Bug Fixes

* Tightened up resource resolver error message ([d677c58](https://github.com/wmfs/statebox/commit/d677c58))


### 📦 Code Refactoring

* Stripped out unneeded code in Wait state ([deb855c](https://github.com/wmfs/statebox/commit/deb855c))


### 🚨 Tests

* Couple of tests covering resource resolver error cases ([b3403d5](https://github.com/wmfs/statebox/commit/b3403d5))
* ErrorState method tests ([36fa5fd](https://github.com/wmfs/statebox/commit/36fa5fd))

## [1.44.1](https://github.com/wmfs/statebox/compare/v1.44.0...v1.44.1) (2019-01-26)


### 🐛 Bug Fixes

* Removed Statebox.validateStateMachineDefinition ([8a497d3](https://github.com/wmfs/statebox/commit/8a497d3))


### 📦 Code Refactoring

* Name tweaks ([89d6beb](https://github.com/wmfs/statebox/commit/89d6beb))
* State Machine helpers to we make one call not two, and don't fish around inside StateMachi ([278aaf5](https://github.com/wmfs/statebox/commit/278aaf5))

# [1.44.0](https://github.com/wmfs/statebox/compare/v1.43.0...v1.44.0) (2019-01-26)


### ✨ Features

* Added Statebox.registerResourceResolver ([212f952](https://github.com/wmfs/statebox/commit/212f952))


### 📦 Code Refactoring

* Move resource resolution and ModuleResource into resources/ and out of Task completely ([7c38d3c](https://github.com/wmfs/statebox/commit/7c38d3c))
* Pop Modules off by themselves ([e8fc5f1](https://github.com/wmfs/statebox/commit/e8fc5f1))
* Pull all the module initialisation stuff out into a helper class ([4b907a0](https://github.com/wmfs/statebox/commit/4b907a0))
* Pull resource resolution out of the Task constructor ([7aff1a1](https://github.com/wmfs/statebox/commit/7aff1a1))
* Pulled module resolution out of resolve, paving way for additional resource resolvers ([9a0147f](https://github.com/wmfs/statebox/commit/9a0147f))

# [1.43.0](https://github.com/wmfs/statebox/compare/v1.42.0...v1.43.0) (2019-01-25)


### ✨ Features

* Initial Parameters implementation ([35fc6d5](https://github.com/wmfs/statebox/commit/35fc6d5))
* Parameter implementation, including reference path evaluation and field replacement ([9e51a67](https://github.com/wmfs/statebox/commit/9e51a67))
* Raise States.ParameterPathFailure if JSONPath returns no Extracted Value ([53b49fe](https://github.com/wmfs/statebox/commit/53b49fe))


### 🐛 Bug Fixes

* Parameters Extracted Value can be multi-valued arrays, as well as atomic values. ([1cd1d6c](https://github.com/wmfs/statebox/commit/1cd1d6c))
* Use States.TaskFailed instead of literal ([ccd71f1](https://github.com/wmfs/statebox/commit/ccd71f1))


### 📦 Code Refactoring

* Pull out error states. ([915f339](https://github.com/wmfs/statebox/commit/915f339))
* Simplify PathHandler import ([5567ac9](https://github.com/wmfs/statebox/commit/5567ac9))
* Split input/result/output path handlers out from Base-state ([54a09b0](https://github.com/wmfs/statebox/commit/54a09b0))
* Tidy up Task.Context.resolveInputPaths ([f9b7c47](https://github.com/wmfs/statebox/commit/f9b7c47))
* Use ErrorStates instead of literals. ([3de299a](https://github.com/wmfs/statebox/commit/3de299a))


### 📚 Documentation

* Update README to reference statelint. ([26bdbe5](https://github.com/wmfs/statebox/commit/26bdbe5))


### 🚨 Tests

* Initial tests for Parameters field ([478342f](https://github.com/wmfs/statebox/commit/478342f))
* Tests for Parameters with reference path evaluation ([5cf87b2](https://github.com/wmfs/statebox/commit/5cf87b2))


### 💎 Styles

* Lint fixes ([fdb6caf](https://github.com/wmfs/statebox/commit/fdb6caf))

# [1.42.0](https://github.com/wmfs/statebox/compare/v1.41.0...v1.42.0) (2019-01-17)


### ✨ Features

* Expose findModuleByName method. ([0acc380](https://github.com/wmfs/statebox/commit/0acc380))


### 🛠 Builds

* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement ([b06db72](https://github.com/wmfs/statebox/commit/b06db72))
* **deps-dev:** update semantic-release requirement ([79c6183](https://github.com/wmfs/statebox/commit/79c6183))


### 📦 Code Refactoring

* in deserialise(), surround JSON.parse in try/catch in case the incoming ctx/executionOptions are strings ([3ea2de5](https://github.com/wmfs/statebox/commit/3ea2de5))

# [1.41.0](https://github.com/wmfs/statebox/compare/v1.40.0...v1.41.0) (2018-12-19)


### ✨ Features

* Parallel State works as per spec ([3554a27](https://github.com/wmfs/statebox/commit/3554a27))


### 🐛 Bug Fixes

* Correct implementation of failed branch handling ([3919a95](https://github.com/wmfs/statebox/commit/3919a95))
* Handle Catch in Parallel branches properly. ([ebd3e75](https://github.com/wmfs/statebox/commit/ebd3e75))
* Set Task Context stateMachineMeta ([1c95c7d](https://github.com/wmfs/statebox/commit/1c95c7d))
* Strip out ParallelBranchTracker and fold into Base-state ([32a08c0](https://github.com/wmfs/statebox/commit/32a08c0))
* Use per-branch parallel context ([48d767c](https://github.com/wmfs/statebox/commit/48d767c))
* When a Parallel branch completes, run processTaskSuccess on the correct object ([c5c58d9](https://github.com/wmfs/statebox/commit/c5c58d9))


### 🛠 Builds

* **deps:** update boom requirement from 7.2.2 to 7.3.0 ([f8cff0a](https://github.com/wmfs/statebox/commit/f8cff0a))
* **deps:** update deepmerge requirement from 2.2.1 to 3.0.0 ([ae08ba8](https://github.com/wmfs/statebox/commit/ae08ba8))
* **deps:** update luxon requirement from 1.8.1 to 1.8.2 ([2f464a0](https://github.com/wmfs/statebox/commit/2f464a0))
* **deps-dev:** update semantic-release requirement ([201d426](https://github.com/wmfs/statebox/commit/201d426))


### 📦 Code Refactoring

* Use const for number of state machines we run in the parallel tests ([af4b8c3](https://github.com/wmfs/statebox/commit/af4b8c3))


### 🚨 Tests

* Add FunWithMath test ([cfde7d7](https://github.com/wmfs/statebox/commit/cfde7d7))
* Additional Parallel state tests with various levels of nesting. ([168ebbe](https://github.com/wmfs/statebox/commit/168ebbe))
* Extra parallel state machine with failing branches tests ([f85cfa7](https://github.com/wmfs/statebox/commit/f85cfa7))
* Remove some console.log output ([5965907](https://github.com/wmfs/statebox/commit/5965907))
* Removed more console.log noise ([18e9e81](https://github.com/wmfs/statebox/commit/18e9e81))
* Tests covering input and result path for Parallel states ([176f2d1](https://github.com/wmfs/statebox/commit/176f2d1))


### ♻️ Chores

* **release:** 1.37.2 [skip ci] ([ef61846](https://github.com/wmfs/statebox/commit/ef61846))
* **release:** 1.37.3 [skip ci] ([1bac62c](https://github.com/wmfs/statebox/commit/1bac62c))
* **release:** 1.38.0 [skip ci] ([9ef4715](https://github.com/wmfs/statebox/commit/9ef4715))
* **release:** 1.39.0 [skip ci] ([ce6b51c](https://github.com/wmfs/statebox/commit/ce6b51c))

# [1.40.0](https://github.com/wmfs/statebox/compare/v1.39.1...v1.40.0) (2018-12-11)


### 🐛 Bug Fixes

* Pull in asl-choice-processor update so Choice doesn't explode on empty input. ([ee2d80d](https://github.com/wmfs/statebox/commit/ee2d80d))


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([2fea4fe](https://github.com/wmfs/statebox/commit/2fea4fe))

## [1.39.1](https://github.com/wmfs/statebox/compare/v1.39.0...v1.39.1) (2018-12-11)


### 🐛 Bug Fixes

* When nothing matches in a Choice state, return a States.NoChoiceMatched error ([ab4a0b9](https://github.com/wmfs/statebox/commit/ab4a0b9))


### 🚨 Tests

* Remove duplicate fail state tests ([da119d3](https://github.com/wmfs/statebox/commit/da119d3))

# [1.39.0](https://github.com/wmfs/statebox/compare/v1.38.0...v1.39.0) (2018-12-06)


### 🛠 Builds

* **deps:** update deepmerge requirement from 2.2.1 to 3.0.0 ([b9de373](https://github.com/wmfs/statebox/commit/b9de373))

# [1.38.0](https://github.com/wmfs/statebox/compare/v1.37.3...v1.38.0) (2018-12-06)


### 🛠 Builds

* **deps:** update boom requirement from 7.2.2 to 7.3.0 ([fc0246a](https://github.com/wmfs/statebox/commit/fc0246a))
* **deps:** update luxon requirement from 1.8.1 to 1.8.2 ([19db482](https://github.com/wmfs/statebox/commit/19db482))
* **deps-dev:** update semantic-release requirement ([930f7a6](https://github.com/wmfs/statebox/commit/930f7a6))

## [1.37.3](https://github.com/wmfs/statebox/compare/v1.37.2...v1.37.3) (2018-12-06)


### 🐛 Bug Fixes

* Set Task Context stateMachineMeta ([237716b](https://github.com/wmfs/statebox/commit/237716b))

## [1.37.2](https://github.com/wmfs/statebox/compare/v1.37.1...v1.37.2) (2018-12-04)


### 🐛 Bug Fixes

* Return executionDescription back out of setTaskFailure ([e765f13](https://github.com/wmfs/statebox/commit/e765f13))
* Round-trip errors through the Dao correctly. ([5c1c8c5](https://github.com/wmfs/statebox/commit/5c1c8c5))


### 📦 Code Refactoring

* convertJsonpathToDottie is always called with a valid jsonpath, and never supplied with a ([93f2aee](https://github.com/wmfs/statebox/commit/93f2aee))
* Simplified implementation to avoid slicing strings multiple times ([d1044b0](https://github.com/wmfs/statebox/commit/d1044b0))


### 🚨 Tests

* Check for not existing rather than undefined ([04ec24a](https://github.com/wmfs/statebox/commit/04ec24a))
* Move Fail State test into it's own file ([e7a3a09](https://github.com/wmfs/statebox/commit/e7a3a09))
* Pulled Wait State tests out into their own file ([b4029ab](https://github.com/wmfs/statebox/commit/b4029ab))


### 💎 Styles

* standard.js fixes ([a62c51d](https://github.com/wmfs/statebox/commit/a62c51d))

## [1.37.1](https://github.com/wmfs/statebox/compare/v1.37.0...v1.37.1) (2018-12-04)


### 🐛 Bug Fixes

* Propogate promise out of Task.processState so we can await of revivication ([0142233](https://github.com/wmfs/statebox/commit/0142233))


### 📦 Code Refactoring

* Switch out a couple of start up tests for before() { ... } ([eb52187](https://github.com/wmfs/statebox/commit/eb52187))
* use before instead of tests ([6df08f3](https://github.com/wmfs/statebox/commit/6df08f3))
* **test:** use before/after instead of tests ([eacb606](https://github.com/wmfs/statebox/commit/eacb606))
* **test:** user before instead of setup tests ([bfd88dd](https://github.com/wmfs/statebox/commit/bfd88dd))


### 🚨 Tests

* Move Parallel State tests into separate file ([84e2ad1](https://github.com/wmfs/statebox/commit/84e2ad1))
* Move Wait State tests into their own file ([da5b83e](https://github.com/wmfs/statebox/commit/da5b83e))
* Pull Fail state out into own test file ([f8fc0c7](https://github.com/wmfs/statebox/commit/f8fc0c7))
* Test with PGStorageService if available ([62a4b8b](https://github.com/wmfs/statebox/commit/62a4b8b))

# [1.37.0](https://github.com/wmfs/statebox/compare/v1.36.0...v1.37.0) (2018-11-27)


### 🛠 Builds

* **deps:** update luxon requirement from 1.8.0 to 1.8.1 ([fcd80b4](https://github.com/wmfs/statebox/commit/fcd80b4))
* **deps-dev:** update semantic-release requirement ([2cfe4cb](https://github.com/wmfs/statebox/commit/2cfe4cb))

# [1.36.0](https://github.com/wmfs/statebox/compare/v1.35.0...v1.36.0) (2018-11-23)


### 🛠 Builds

* **deps:** update luxon requirement from 1.7.1 to 1.8.0 ([679ae32](https://github.com/wmfs/statebox/commit/679ae32))
* **deps-dev:** update semantic-release requirement ([e21415d](https://github.com/wmfs/statebox/commit/e21415d))

# [1.35.0](https://github.com/wmfs/statebox/compare/v1.34.3...v1.35.0) (2018-11-17)


### 🛠 Builds

* **deps:** update luxon requirement from 1.6.2 to 1.7.1 ([355bb56](https://github.com/wmfs/statebox/commit/355bb56))

## [1.34.3](https://github.com/wmfs/statebox/compare/v1.34.2...v1.34.3) (2018-11-15)


### 🐛 Bug Fixes

* pass the state machine title out on list ([aa07c74](https://github.com/wmfs/statebox/commit/aa07c74))


### 🛠 Builds

* **deps-dev:** update semantic-release requirement ([dd6c84c](https://github.com/wmfs/statebox/commit/dd6c84c))

## [1.34.2](https://github.com/wmfs/statebox/compare/v1.34.1...v1.34.2) (2018-11-14)


### 🐛 Bug Fixes

* return more data on list state machines, as it was before ([049794c](https://github.com/wmfs/statebox/commit/049794c))


### 🛠 Builds

* **deps-dev:** update semantic-release requirement ([8910bff](https://github.com/wmfs/statebox/commit/8910bff))

## [1.34.1](https://github.com/wmfs/statebox/compare/v1.34.0...v1.34.1) (2018-11-12)


### 🐛 Bug Fixes

* **listStateMachines returns name, description:** Rather than direct access to the whole state machi ([276286c](https://github.com/wmfs/statebox/commit/276286c))
* Added listModuleResources, providing the names of the available resources ([1fa9df4](https://github.com/wmfs/statebox/commit/1fa9df4))

# [1.34.0](https://github.com/wmfs/statebox/compare/v1.33.0...v1.34.0) (2018-11-10)


### 🛠 Builds

* **deps:** update luxon requirement from 1.6.1 to 1.6.2 ([3590bfb](https://github.com/wmfs/statebox/commit/3590bfb))

# [1.33.0](https://github.com/wmfs/statebox/compare/v1.32.0...v1.33.0) (2018-11-10)


### 🛠 Builds

* **deps:** update luxon requirement from 1.6.0 to 1.6.1 ([5f7019c](https://github.com/wmfs/statebox/commit/5f7019c))

# [1.32.0](https://github.com/wmfs/statebox/compare/v1.31.0...v1.32.0) (2018-11-10)


### 🛠 Builds

* **deps:** update luxon requirement from 1.5.0 to 1.6.0 ([6309ecc](https://github.com/wmfs/statebox/commit/6309ecc))
* **deps-dev:** update semantic-release requirement ([110837a](https://github.com/wmfs/statebox/commit/110837a))

# [1.31.0](https://github.com/wmfs/statebox/compare/v1.30.0...v1.31.0) (2018-11-04)


### 🛠 Builds

* **deps:** update luxon requirement from 1.4.6 to 1.5.0 ([1630405](https://github.com/wmfs/statebox/commit/1630405))

# [1.30.0](https://github.com/wmfs/statebox/compare/v1.29.0...v1.30.0) (2018-11-03)


### 🛠 Builds

* **deps:** update luxon requirement from 1.4.5 to 1.4.6 ([6d15874](https://github.com/wmfs/statebox/commit/6d15874))

# [1.29.0](https://github.com/wmfs/statebox/compare/v1.28.0...v1.29.0) (2018-11-03)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([62e65e2](https://github.com/wmfs/statebox/commit/62e65e2))

# [1.28.0](https://github.com/wmfs/statebox/compare/v1.27.0...v1.28.0) (2018-11-03)


### 🛠 Builds

* **deps:** update boom requirement from 7.2.1 to 7.2.2 ([d46cde8](https://github.com/wmfs/statebox/commit/d46cde8))
* **deps-dev:** update semantic-release requirement ([cd7da7f](https://github.com/wmfs/statebox/commit/cd7da7f))

# [1.27.0](https://github.com/wmfs/statebox/compare/v1.26.0...v1.27.0) (2018-11-01)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([0af404d](https://github.com/wmfs/statebox/commit/0af404d))

# [1.26.0](https://github.com/wmfs/statebox/compare/v1.25.0...v1.26.0) (2018-11-01)


### 🛠 Builds

* **deps:** update boom requirement from 7.2.0 to 7.2.1 ([a69fe59](https://github.com/wmfs/statebox/commit/a69fe59))

# [1.25.0](https://github.com/wmfs/statebox.git/compare/v1.24.0...v1.25.0) (2018-10-31)


### 🛠 Builds

* **deps:** update luxon requirement from 1.4.4 to 1.4.5 ([46930df](https://github.com/wmfs/statebox.git/commit/46930df))
* **deps-dev:** update semantic-release requirement ([8fb3564](https://github.com/wmfs/statebox.git/commit/8fb3564))

# [1.24.0](https://github.com/wmfs/statebox/compare/v1.23.1...v1.24.0) (2018-10-23)


### 🛠 Builds

* **deps:** update dottie requirement from 2.0.0 to 2.0.1 ([4ca1490](https://github.com/wmfs/statebox/commit/4ca1490))
* **deps-dev:** update semantic-release requirement ([2b34863](https://github.com/wmfs/statebox/commit/2b34863))
* **deps-dev:** update semantic-release requirement ([5f1fe12](https://github.com/wmfs/statebox/commit/5f1fe12))


### 🚨 Tests

* Pull Choice Tests out into their own file ([76e832a](https://github.com/wmfs/statebox/commit/76e832a))

## [1.23.1](https://github.com/wmfs/statebox/compare/v1.23.0...v1.23.1) (2018-10-19)


### 🐛 Bug Fixes

* Ensure Succeed states end the state machine ([92fb5b5](https://github.com/wmfs/statebox/commit/92fb5b5))
* InputPath is applied to all state types. ([2b9eab6](https://github.com/wmfs/statebox/commit/2b9eab6))
* OutputPath is applied to all state types ([d87dc11](https://github.com/wmfs/statebox/commit/d87dc11))


### 📦 Code Refactoring

* Reordered BaseState methods. Moved updateCurrentStateName into Choice. ([b33f03e](https://github.com/wmfs/statebox/commit/b33f03e))


### 🚨 Tests

* Commented out test cases which capture Spec behaviour we don't currently support. ([1fad6c0](https://github.com/wmfs/statebox/commit/1fad6c0))
* Succeed State tests ([f5011c8](https://github.com/wmfs/statebox/commit/f5011c8))

# [1.23.0](https://github.com/wmfs/statebox/compare/v1.22.0...v1.23.0) (2018-10-19)


### 🛠 Builds

* **deps:** update luxon requirement from 1.4.3 to 1.4.4 ([fa431b4](https://github.com/wmfs/statebox/commit/fa431b4))

# [1.22.0](https://github.com/wmfs/statebox/compare/v1.21.0...v1.22.0) (2018-10-19)


### ✨ Features

* Choice state respects InputPath. Support InputPath === null in Choice and Task. ([640f7cf](https://github.com/wmfs/statebox/commit/640f7cf))
* Implement Wait with SecondsPath, Timestamp, and TimestampPath ([784cf18](https://github.com/wmfs/statebox/commit/784cf18))


### 🐛 Bug Fixes

* Default options to {}, so new Statebox() works ([527f79b](https://github.com/wmfs/statebox/commit/527f79b))
* Further work on InputPath and ResultPath behaviour ([42d6f83](https://github.com/wmfs/statebox/commit/42d6f83))
* Handle ResultPath === null correctly ([865a75d](https://github.com/wmfs/statebox/commit/865a75d))
* Wait state properly applies InputPath ([4595da9](https://github.com/wmfs/statebox/commit/4595da9))


### 🛠 Builds

* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/changelog requirement ([eea1a9b](https://github.com/wmfs/statebox/commit/eea1a9b))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement ([237936e](https://github.com/wmfs/statebox/commit/237936e))
* **deps-dev:** update express requirement from 4.16.3 to 4.16.4 ([f7b997b](https://github.com/wmfs/statebox/commit/f7b997b))
* **deps-dev:** update nyc requirement from 13.0.1 to 13.1.0 ([0931951](https://github.com/wmfs/statebox/commit/0931951))
* **deps-dev:** update semantic-release requirement ([7cc7d5d](https://github.com/wmfs/statebox/commit/7cc7d5d))


### 📚 Documentation

* **README:** Add logo to README ([f9d1398](https://github.com/wmfs/statebox/commit/f9d1398))


### 🚨 Tests

* Better Top-level test names ([a13819f](https://github.com/wmfs/statebox/commit/a13819f))
* Commented out test cases which capture Spec behaviour we don't currently support. ([d170cfc](https://github.com/wmfs/statebox/commit/d170cfc))
* Correct test now wait tests aren't using module:hello ([e5cb7c7](https://github.com/wmfs/statebox/commit/e5cb7c7))
* Ensure statebox is properly initialised ([3fec7a8](https://github.com/wmfs/statebox/commit/3fec7a8))
* Move tests of core states out into separate test file ([dabe237](https://github.com/wmfs/statebox/commit/dabe237))
* Remove restrictions element from all state machine fixtures ([dda54c2](https://github.com/wmfs/statebox/commit/dda54c2))
* Reorder state tests to match the state type order in the spec ([5f20452](https://github.com/wmfs/statebox/commit/5f20452))
* Split Pass tests out into a separate file ([8e115f4](https://github.com/wmfs/statebox/commit/8e115f4))
* Test Pass with all combinations of Result and ResultPath ([a155bb3](https://github.com/wmfs/statebox/commit/a155bb3))
* Test Wait with timestamp in the past, or with -ve SecondsPath value ([1a8b656](https://github.com/wmfs/statebox/commit/1a8b656))


### 💎 Styles

* standard.js fixes ([9152da3](https://github.com/wmfs/statebox/commit/9152da3))
* Standards fix ([6cb5a39](https://github.com/wmfs/statebox/commit/6cb5a39))

# [1.21.0](https://github.com/wmfs/statebox/compare/v1.20.0...v1.21.0) (2018-10-08)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([cb8f0c0](https://github.com/wmfs/statebox/commit/cb8f0c0))

# [1.20.0](https://github.com/wmfs/statebox/compare/v1.19.0...v1.20.0) (2018-10-08)


### 🛠 Builds

* **deps:** update debug requirement from 4.0.1 to 4.1.0 ([9b3c05e](https://github.com/wmfs/statebox/commit/9b3c05e))
* **deps-dev:** update semantic-release requirement ([74e2f23](https://github.com/wmfs/statebox/commit/74e2f23))

# [1.19.0](https://github.com/wmfs/statebox/compare/v1.18.0...v1.19.0) (2018-10-03)


### 🛠 Builds

* **deps:** update deepmerge requirement from 2.2.0 to 2.2.1 ([b592292](https://github.com/wmfs/statebox/commit/b592292))

# [1.18.0](https://github.com/wmfs/statebox/compare/v1.17.0...v1.18.0) (2018-10-03)


### 🛠 Builds

* **deps:** update deepmerge requirement from 2.1.1 to 2.2.0 ([2fdf054](https://github.com/wmfs/statebox/commit/2fdf054))
* **deps-dev:** update chai requirement from 4.1.2 to 4.2.0 ([cf9a8ab](https://github.com/wmfs/statebox/commit/cf9a8ab))

# [1.17.0](https://github.com/wmfs/statebox/compare/v1.16.0...v1.17.0) (2018-09-26)


### ✨ Features

* Complete Succeed state implmentation ([59f14c5](https://github.com/wmfs/statebox/commit/59f14c5))


### 💎 Styles

* Standards fix ([df7c60b](https://github.com/wmfs/statebox/commit/df7c60b))

# [1.16.0](https://github.com/wmfs/statebox/compare/v1.15.0...v1.16.0) (2018-09-25)


### ✨ Features

* **$browser!:** Switch from process.nextTick to Promise.resolve().then ... ([0b974b4](https://github.com/wmfs/statebox/commit/0b974b4))


### 🐛 Bug Fixes

* **Memory-dao:** Remove unused getBranchSummary method ([c582019](https://github.com/wmfs/statebox/commit/c582019))


### 🛠 Builds

* **deps-dev:** update semantic-release requirement ([c755da4](https://github.com/wmfs/statebox/commit/c755da4))

# [1.15.0](https://github.com/wmfs/statebox/compare/v1.14.0...v1.15.0) (2018-09-12)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([e51639f](https://github.com/wmfs/statebox/commit/e51639f))

# [1.14.0](https://github.com/wmfs/statebox/compare/v1.13.0...v1.14.0) (2018-09-12)


### 🛠 Builds

* **deps:** update lodash requirement from 4.17.10 to 4.17.11 ([178b8e6](https://github.com/wmfs/statebox/commit/178b8e6))

# [1.13.0](https://github.com/wmfs/statebox/compare/v1.12.0...v1.13.0) (2018-09-12)


### ✨ Features

* Improve sendTaskFailure handling ([30e730a](https://github.com/wmfs/statebox/commit/30e730a))


### 🛠 Builds

* **deps-dev:** update semantic-release requirement ([623c8ef](https://github.com/wmfs/statebox/commit/623c8ef))


### 💎 Styles

* Flipped order of failExecution parameters so they are more natural ([c48bb19](https://github.com/wmfs/statebox/commit/c48bb19))

# [1.12.0](https://github.com/wmfs/statebox/compare/v1.11.0...v1.12.0) (2018-09-11)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([824c3a8](https://github.com/wmfs/statebox/commit/824c3a8))

# [1.11.0](https://github.com/wmfs/statebox/compare/v1.10.0...v1.11.0) (2018-09-11)


### 🛠 Builds

* **deps:** update debug requirement from 4.0.0 to 4.0.1 ([6362485](https://github.com/wmfs/statebox/commit/6362485))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement ([ea378cd](https://github.com/wmfs/statebox/commit/ea378cd))

# [1.10.0](https://github.com/wmfs/statebox/compare/v1.9.0...v1.10.0) (2018-09-11)


### 🛠 Builds

* **deps:** update debug requirement from 3.2.3 to 4.0.0 ([423df72](https://github.com/wmfs/statebox/commit/423df72))

# [1.9.0](https://github.com/wmfs/statebox/compare/v1.8.0...v1.9.0) (2018-09-11)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([6b46aac](https://github.com/wmfs/statebox/commit/6b46aac))
* **deps:** update debug requirement from 3.2.1 to 3.2.3 ([3e4a22a](https://github.com/wmfs/statebox/commit/3e4a22a))

# [1.8.0](https://github.com/wmfs/statebox/compare/v1.7.0...v1.8.0) (2018-09-11)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement ([5f0a9d0](https://github.com/wmfs/statebox/commit/5f0a9d0))

# [1.7.0](https://github.com/wmfs/statebox/compare/v1.6.0...v1.7.0) (2018-09-11)


### 🛠 Builds

* **deps:** update debug requirement from 3.1.0 to 3.2.1 ([72652f8](https://github.com/wmfs/statebox/commit/72652f8))

# [1.6.0](https://github.com/wmfs/statebox/compare/v1.5.0...v1.6.0) (2018-09-10)


### ✨ Features

* Added error details onto executionOptions so they get persisted to storage ([c100290](https://github.com/wmfs/statebox/commit/c100290))

# [1.5.0](https://github.com/wmfs/statebox/compare/v1.4.1...v1.5.0) (2018-09-10)


### ✨ Features

* Add sendTaskRevivifaction method to restart failed state machines ([afc3e09](https://github.com/wmfs/statebox/commit/afc3e09))


### 🐛 Bug Fixes

* Added some console logging to context.sendTaskFailure ([7f51266](https://github.com/wmfs/statebox/commit/7f51266))


### 🛠 Builds

* **deps-dev:** update codecov requirement from 3.0.4 to 3.1.0 ([3c4d8d8](https://github.com/wmfs/statebox/commit/3c4d8d8))
* **deps-dev:** update semantic-release requirement ([da0f6d5](https://github.com/wmfs/statebox/commit/da0f6d5))
* **deps-dev:** update semantic-release requirement ([731db75](https://github.com/wmfs/statebox/commit/731db75))


### 🚨 Tests

* corrected test and standards fixes ([4ae1f3d](https://github.com/wmfs/statebox/commit/4ae1f3d))

## [1.4.1](https://github.com/wmfs/statebox/compare/v1.4.0...v1.4.1) (2018-09-04)


### 🐛 Bug Fixes

* Beef up is object check to avoid trying work with a null ([fd60fa1](https://github.com/wmfs/statebox/commit/fd60fa1))

# [1.4.0](https://github.com/wmfs/statebox/compare/v1.3.2...v1.4.0) (2018-09-03)


### ✨ Features

* CreateStateMachines returns a promise, rather than taking a callback ([af6a8e3](https://github.com/wmfs/statebox/commit/af6a8e3))


### 🐛 Bug Fixes

* Reinstated stateMachineMeta ([c43c10a](https://github.com/wmfs/statebox/commit/c43c10a))


### 🛠 Builds

* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement from 7.0.1 to 7.0.2 ([85e551b](https://github.com/wmfs/statebox/commit/85e551b))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement from 7.0.2 to 7.0.3 ([6fbd188](https://github.com/wmfs/statebox/commit/6fbd188))
* **deps-dev:** update nyc requirement from 12.0.2 to 13.0.1 ([414cba4](https://github.com/wmfs/statebox/commit/414cba4))
* **deps-dev:** update semantic-release requirement from 15.9.11 to 15.9.12 ([cd3f927](https://github.com/wmfs/statebox/commit/cd3f927))
* **deps-dev:** update semantic-release requirement from 15.9.3 to 15.9.5 ([a2ea09c](https://github.com/wmfs/statebox/commit/a2ea09c))
* **deps-dev:** update semantic-release requirement from 15.9.5 to 15.9.6 ([f968e4d](https://github.com/wmfs/statebox/commit/f968e4d))
* **deps-dev:** update semantic-release requirement from 15.9.6 to 15.9.7 ([accea41](https://github.com/wmfs/statebox/commit/accea41))
* **deps-dev:** update semantic-release requirement from 15.9.7 to 15.9.8 ([e1fd725](https://github.com/wmfs/statebox/commit/e1fd725))
* **deps-dev:** update semantic-release requirement from 15.9.8 to 15.9.9 ([84cfe20](https://github.com/wmfs/statebox/commit/84cfe20))
* **deps-dev:** update semantic-release requirement from 15.9.9 to 15.9.11 ([3d9246c](https://github.com/wmfs/statebox/commit/3d9246c))
* **deps-dev:** update semantic-release requirement to 15.9.2 ([8432701](https://github.com/wmfs/statebox/commit/8432701))
* **deps-dev:** update semantic-release requirement to 15.9.3 ([5879742](https://github.com/wmfs/statebox/commit/5879742))
* **deps-dev:** update standard requirement from 11.0.1 to 12.0.1 ([1412ff3](https://github.com/wmfs/statebox/commit/1412ff3))


### 📦 Code Refactoring

* findStates uses native JavaScript methods rather than lodash ([38bd1f9](https://github.com/wmfs/statebox/commit/38bd1f9))
* Not being invoked with callback parameters, so take out all the dead code that handles tha ([c3411bd](https://github.com/wmfs/statebox/commit/c3411bd))
* Pulled parseStateMachines out of createStateMachine ([3cda783](https://github.com/wmfs/statebox/commit/3cda783))
* Remote stateMachineMeta as a parameter to CreateStateMachine ([893ec7f](https://github.com/wmfs/statebox/commit/893ec7f))
* Remove stateMachineMeta as a parameter to StateMachine.init ([64e2fa2](https://github.com/wmfs/statebox/commit/64e2fa2))
* Reworked index.js so it no longer needs lodash ([c3fd879](https://github.com/wmfs/statebox/commit/c3fd879))


### 🚨 Tests

* Correct paths so we can pick up MemoryModel and MemoryStorageService if available. ([7369072](https://github.com/wmfs/statebox/commit/7369072))


### ♻️ Chores

* codecov 3.0.3 -> 3.0.4 ([b22f596](https://github.com/wmfs/statebox/commit/b22f596))


### 💎 Styles

* Standards fix ([ff0312d](https://github.com/wmfs/statebox/commit/ff0312d))

## [1.3.2](https://github.com/wmfs/statebox/compare/v1.3.1...v1.3.2) (2018-07-30)


### 🐛 Bug Fixes

* Parallel States and aggregated results Issue [#20](https://github.com/wmfs/statebox/issues/20) ([f31b19a](https://github.com/wmfs/statebox/commit/f31b19a))


### 🛠 Builds

* **deps-dev:** update semantic-release requirement to 15.9.1 ([fc37ddd](https://github.com/wmfs/statebox/commit/fc37ddd))


### 📦 Code Refactoring

* Remove log ([b17eb0f](https://github.com/wmfs/statebox/commit/b17eb0f))

## [1.3.1](https://github.com/wmfs/statebox/compare/v1.3.0...v1.3.1) (2018-07-26)


### 🐛 Bug Fixes

* Issue [#20](https://github.com/wmfs/statebox/issues/20): Parallel States and aggregated results ([97dab42](https://github.com/wmfs/statebox/commit/97dab42))

# [1.3.0](https://github.com/wmfs/statebox/compare/v1.2.1...v1.3.0) (2018-07-19)


### 🛠 Builds

* **deps:** update [@wmfs](https://github.com/wmfs)/asl-choice-processor requirement to 1.2.0 ([867b6d4](https://github.com/wmfs/statebox/commit/867b6d4))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/changelog requirement to 2.1.2 ([ae7526f](https://github.com/wmfs/statebox/commit/ae7526f))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/changelog requirement to 3.0.0 ([e64b4ac](https://github.com/wmfs/statebox/commit/e64b4ac))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement to 6.0.2 ([52ddf3e](https://github.com/wmfs/statebox/commit/52ddf3e))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement to 7.0.0 ([c3b7283](https://github.com/wmfs/statebox/commit/c3b7283))
* **deps-dev:** update [@semantic-release](https://github.com/semantic-release)/git requirement to 7.0.1 ([465f0a5](https://github.com/wmfs/statebox/commit/465f0a5))
* **deps-dev:** update semantic-release requirement to 15.7.2 ([a1f0071](https://github.com/wmfs/statebox/commit/a1f0071))
* **deps-dev:** update semantic-release requirement to 15.8.0 ([78ff6b3](https://github.com/wmfs/statebox/commit/78ff6b3))
* **deps-dev:** update semantic-release requirement to 15.8.1 ([1396ba9](https://github.com/wmfs/statebox/commit/1396ba9))


### ⚙️ Continuous Integrations

* remove deps-dev scoping release ([cc90cf3](https://github.com/wmfs/statebox/commit/cc90cf3))


### 💎 Styles

* remove comma ([895186c](https://github.com/wmfs/statebox/commit/895186c))
