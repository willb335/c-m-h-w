# Cardano JS SDK package map (master @ 977604a138e549548d6312de9e7c438da08c835a)

Root facts
- Workspace: `packages/*`
- Package manager: `yarn@3.2.1`
- Primary root scripts: `build`, `test`, `lint`, `docs`, `cleanup`, `tx-cbor`

Package directories

- `cardano-services` -> `@cardano-sdk/cardano-services`  
  Purpose: Cardano GraphQL/provider services and projector runtime
- `cardano-services-client` -> `@cardano-sdk/cardano-services-client`  
  Purpose: Client package for cardano services
- `core` -> `@cardano-sdk/core`  
  Purpose: Core Cardano types/libraries
- `crypto` -> `@cardano-sdk/crypto`  
  Purpose: Crypto types/functions
- `dapp-connector` -> `@cardano-sdk/dapp-connector`  
  Purpose: CIP-30 dApp connector types
- `e2e` -> `@cardano-sdk/e2e`  
  Purpose: End-to-end tests across packages
- `golden-test-generator` -> `@cardano-sdk/golden-test-generator`  
  Purpose: Golden test data generation
- `governance` -> `@cardano-sdk/governance`  
  Purpose: Governance types/utilities
- `hardware-ledger` -> `@cardano-sdk/hardware-ledger`  
  Purpose: Ledger mappings/integration
- `hardware-trezor` -> `@cardano-sdk/hardware-trezor`  
  Purpose: Trezor mappings/integration
- `input-selection` -> `@cardano-sdk/input-selection`  
  Purpose: Coin/input selection algorithms/types
- `key-management` -> `@cardano-sdk/key-management`  
  Purpose: Key-management utilities/types
- `ogmios` -> `@cardano-sdk/ogmios`  
  Purpose: Ogmios provider integration
- `projection` -> `@cardano-sdk/projection`  
  Purpose: Chain sync event projection
- `projection-typeorm` -> `@cardano-sdk/projection-typeorm`  
  Purpose: TypeORM-backed projection persistence
- `tx-construction` -> `@cardano-sdk/tx-construction`  
  Purpose: Transaction construction helpers/types
- `util` -> `@cardano-sdk/util`  
  Purpose: Generic utility helpers
- `util-dev` -> `@cardano-sdk/util-dev`  
  Purpose: Test/development utilities
- `util-rxjs` -> `@cardano-sdk/util-rxjs`  
  Purpose: RxJS extensions/utilities
- `wallet` -> `@cardano-sdk/wallet`  
  Purpose: Wallet modules/abstractions
- `web-extension` -> `@cardano-sdk/web-extension`  
  Purpose: Browser extension wallet utilities

Useful docs
- Root: `README.md`
- Getting started: `GETTING_STARTED.md`
- Provider/projector details: `packages/cardano-services/README.md`
- Wallet hardware testing: `packages/wallet/HARDWARE_TESTING.md`
