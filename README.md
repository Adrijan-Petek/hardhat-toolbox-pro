# Hardhat Toolbox Pro

A professional Hardhat toolbox for interacting with Base Mainnet and other Ethereum-compatible networks. This project provides scripts for balance checking, contract deployment, and interaction.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A wallet with private key for transactions

## Installation

1. Clone or download this repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install OpenZeppelin contracts (required for some scripts):
   ```bash
   npm install @openzeppelin/contracts
   ```

## Configuration

### Environment Variables

Create a `.env` file in the root directory and add your private key:

```
PRIVATE_KEY=your_private_key_here
```

**Security Warning:** Never commit your private key to version control. Add `.env` to your `.gitignore`.

### Networks

The project is configured for:
- **Base Mainnet**: `https://mainnet.base.org`
- **Base Sepolia Testnet**: `https://sepolia.base.org`

## Scripts

This toolbox includes 60 scripts for various Hardhat and Ethereum operations. Below is a comprehensive list with usage instructions.

### 1. Check Balance (`scripts/check-balance.js`)
Checks the ETH balance of the configured account.
```bash
npx hardhat run scripts/check-balance.js --network base
```

### 2. Deploy Contract (`scripts/deploy.js`)
Deploys the HelloWorld contract.
```bash
npx hardhat run scripts/deploy.js --network base
```

### 3. Interact with Contract (`scripts/interact.js`)
Interacts with deployed HelloWorld contract.
```bash
npx hardhat run scripts/interact.js --network base
```

### 4. Check Token Balance (`scripts/check-token-balance.js`)
Checks ERC20 token balance.
```bash
npx hardhat run scripts/check-token-balance.js --network base
```

### 5. Transfer Tokens (`scripts/transfer-tokens.js`)
Transfers ERC20 tokens.
```bash
npx hardhat run scripts/transfer-tokens.js --network base
```

### 6. Approve Tokens (`scripts/approve-tokens.js`)
Approves spender for ERC20 tokens.
```bash
npx hardhat run scripts/approve-tokens.js --network base
```

### 7. Mint NFT (`scripts/mint-nft.js`)
Mints ERC721 NFT.
```bash
npx hardhat run scripts/mint-nft.js --network base
```

### 8. Transfer NFT (`scripts/transfer-nft.js`)
Transfers ERC721 NFT.
```bash
npx hardhat run scripts/transfer-nft.js --network base
```

### 9. Check NFT Owner (`scripts/check-nft-owner.js`)
Checks owner of ERC721 token.
```bash
npx hardhat run scripts/check-nft-owner.js --network base
```

### 10. Deploy ERC20 (`scripts/deploy-erc20.js`)
Deploys ERC20 token contract.
```bash
npx hardhat run scripts/deploy-erc20.js --network base
```

### 11. Deploy ERC721 (`scripts/deploy-erc721.js`)
Deploys ERC721 NFT contract.
```bash
npx hardhat run scripts/deploy-erc721.js --network base
```

### 12. Deploy ERC1155 (`scripts/deploy-erc1155.js`)
Deploys ERC1155 multi-token contract.
```bash
npx hardhat run scripts/deploy-erc1155.js --network base
```

### 13. Batch Transfer (`scripts/batch-transfer.js`)
Performs batch ERC20 transfers.
```bash
npx hardhat run scripts/batch-transfer.js --network base
```

### 14. Estimate Gas (`scripts/estimate-gas.js`)
Estimates gas for a transaction.
```bash
npx hardhat run scripts/estimate-gas.js --network base
```

### 15. Send ETH (`scripts/send-eth.js`)
Sends ETH to an address.
```bash
npx hardhat run scripts/send-eth.js --network base
```

### 16. Check Transaction (`scripts/check-transaction.js`)
Checks transaction details and receipt.
```bash
npx hardhat run scripts/check-transaction.js --network base
```

### 17. Get Block Info (`scripts/get-block-info.js`)
Retrieves latest block information.
```bash
npx hardhat run scripts/get-block-info.js --network base
```

### 18. Get Contract Events (`scripts/get-contract-events.js`)
Queries events from a contract.
```bash
npx hardhat run scripts/get-contract-events.js --network base
```

### 19. Deploy Multisig (`scripts/deploy-multisig.js`)
Deploys simple multisig wallet.
```bash
npx hardhat run scripts/deploy-multisig.js --network base
```

### 20. Submit Multisig TX (`scripts/submit-multisig-tx.js`)
Submits transaction to multisig.
```bash
npx hardhat run scripts/submit-multisig-tx.js --network base
```

### 21. Confirm Multisig TX (`scripts/confirm-multisig-tx.js`)
Confirms multisig transaction.
```bash
npx hardhat run scripts/confirm-multisig-tx.js --network base
```

### 22. Execute Multisig TX (`scripts/execute-multisig-tx.js`)
Executes confirmed multisig transaction.
```bash
npx hardhat run scripts/execute-multisig-tx.js --network base
```

### 23. Deploy Timelock (`scripts/deploy-timelock.js`)
Deploys timelock controller.
```bash
npx hardhat run scripts/deploy-timelock.js --network base
```

### 24. Schedule Timelock TX (`scripts/schedule-timelock-tx.js`)
Schedules transaction in timelock.
```bash
npx hardhat run scripts/schedule-timelock-tx.js --network base
```

### 25. Execute Timelock TX (`scripts/execute-timelock-tx.js`)
Executes scheduled timelock transaction.
```bash
npx hardhat run scripts/execute-timelock-tx.js --network base
```

### 26. Deploy Proxy (`scripts/deploy-proxy.js`)
Deploys upgradable proxy contract.
```bash
npx hardhat run scripts/deploy-proxy.js --network base
```

### 27. Upgrade Proxy (`scripts/upgrade-proxy.js`)
Upgrades proxy to new implementation.
```bash
npx hardhat run scripts/upgrade-proxy.js --network base
```

### 28. Deploy Governor (`scripts/deploy-governor.js`)
Deploys governance contract.
```bash
npx hardhat run scripts/deploy-governor.js --network base
```

### 29. Propose Governance (`scripts/propose-governance.js`)
Creates governance proposal.
```bash
npx hardhat run scripts/propose-governance.js --network base
```

### 30. Vote Governance (`scripts/vote-governance.js`)
Votes on governance proposal.
```bash
npx hardhat run scripts/vote-governance.js --network base
```

### 31. Execute Governance (`scripts/execute-governance.js`)
Executes passed governance proposal.
```bash
npx hardhat run scripts/execute-governance.js --network base
```

### 32. Deploy Oracle (`scripts/deploy-oracle.js`)
Deploys simple price oracle.
```bash
npx hardhat run scripts/deploy-oracle.js --network base
```

### 33. Update Oracle (`scripts/update-oracle.js`)
Updates price in oracle.
```bash
npx hardhat run scripts/update-oracle.js --network base
```

### 34. Get Oracle Price (`scripts/get-oracle-price.js`)
Retrieves price from oracle.
```bash
npx hardhat run scripts/get-oracle-price.js --network base
```

### 35. Deploy VRF (`scripts/deploy-vrf.js`)
Deploys verifiable random function.
```bash
npx hardhat run scripts/deploy-vrf.js --network base
```

### 36. Request Random (`scripts/request-random.js`)
Requests random number from VRF.
```bash
npx hardhat run scripts/request-random.js --network base
```

### 37. Deploy Flash Loan (`scripts/deploy-flashloan.js`)
Deploys flash loan contract.
```bash
npx hardhat run scripts/deploy-flashloan.js --network base
```

### 38. Execute Flash Loan (`scripts/execute-flashloan.js`)
Executes flash loan.
```bash
npx hardhat run scripts/execute-flashloan.js --network base
```

### 39. Swap Uniswap (`scripts/swap-uniswap.js`)
Performs token swap on Uniswap.
```bash
npx hardhat run scripts/swap-uniswap.js --network base
```

### 40. Add Liquidity (`scripts/add-liquidity.js`)
Adds liquidity to Uniswap pool.
```bash
npx hardhat run scripts/add-liquidity.js --network base
```

### 41. Remove Liquidity (`scripts/remove-liquidity.js`)
Removes liquidity from Uniswap pool.
```bash
npx hardhat run scripts/remove-liquidity.js --network base
```

### 42. Deploy Lending (`scripts/deploy-lending.js`)
Deploys lending protocol.
```bash
npx hardhat run scripts/deploy-lending.js --network base
```

### 43. Deposit Lending (`scripts/deposit-lending.js`)
Deposits to lending pool.
```bash
npx hardhat run scripts/deposit-lending.js --network base
```

### 44. Borrow Lending (`scripts/borrow-lending.js`)
Borrows from lending pool.
```bash
npx hardhat run scripts/borrow-lending.js --network base
```

### 45. Repay Lending (`scripts/repay-lending.js`)
Repays borrowed amount.
```bash
npx hardhat run scripts/repay-lending.js --network base
```

### 46. Deploy Bridge (`scripts/deploy-bridge.js`)
Deploys cross-chain bridge.
```bash
npx hardhat run scripts/deploy-bridge.js --network base
```

### 47. Bridge Tokens (`scripts/bridge-tokens.js`)
Locks tokens for bridging.
```bash
npx hardhat run scripts/bridge-tokens.js --network base
```

### 48. Claim Bridge (`scripts/claim-bridge.js`)
Claims bridged tokens.
```bash
npx hardhat run scripts/claim-bridge.js --network base
```

### 49. Deploy Staking (`scripts/deploy-staking.js`)
Deploys staking contract.
```bash
npx hardhat run scripts/deploy-staking.js --network base
```

### 50. Stake Tokens (`scripts/stake-tokens.js`)
Stakes tokens in pool.
```bash
npx hardhat run scripts/stake-tokens.js --network base
```

### 51. Unstake Tokens (`scripts/unstake-tokens.js`)
Unstakes tokens from pool.
```bash
npx hardhat run scripts/unstake-tokens.js --network base
```

### 52. Claim Rewards (`scripts/claim-rewards.js`)
Claims staking rewards.
```bash
npx hardhat run scripts/claim-rewards.js --network base
```

### 53. Deploy Farm (`scripts/deploy-farm.js`)
Deploys yield farming contract.
```bash
npx hardhat run scripts/deploy-farm.js --network base
```

### 54. Deposit Farm (`scripts/deposit-farm.js`)
Deposits to farming pool.
```bash
npx hardhat run scripts/deposit-farm.js --network base
```

### 55. Harvest Farm (`scripts/harvest-farm.js`)
Harvests farming rewards.
```bash
npx hardhat run scripts/harvest-farm.js --network base
```

### 56. Deploy Airdrop (`scripts/deploy-airdrop.js`)
Deploys airdrop contract.
```bash
npx hardhat run scripts/deploy-airdrop.js --network base
```

### 57. Claim Airdrop (`scripts/claim-airdrop.js`)
Claims airdrop tokens.
```bash
npx hardhat run scripts/claim-airdrop.js --network base
```

### 58. Deploy Vault (`scripts/deploy-vault.js`)
Deploys token vault.
```bash
npx hardhat run scripts/deploy-vault.js --network base
```

### 59. Deposit Vault (`scripts/deposit-vault.js`)
Deposits to vault.
```bash
npx hardhat run scripts/deposit-vault.js --network base
```

**Note:** Before running most scripts, update the placeholder addresses (e.g., `0xYourTokenAddress`) with actual deployed contract addresses or desired values.

## Contract Details

This project includes various sample contracts for demonstration:

- **HelloWorld**: Basic message storage contract
- **ERC20Token**: Standard ERC20 token implementation
- **ERC721Token**: Standard ERC721 NFT implementation  
- **ERC1155Token**: Standard ERC1155 multi-token implementation
- **SimpleMultisig**: Basic multi-signature wallet
- **Timelock**: Time-locked execution controller
- **UpgradeableProxy**: Transparent upgradeable proxy
- **MyGovernor**: Governance contract with voting
- **SimpleOracle**: Basic price oracle
- **SimpleVRF**: Simple verifiable random function
- **SimpleFlashLoan**: Basic flash loan provider
- **SimpleLending**: Basic lending protocol
- **SimpleBridge**: Basic cross-chain bridge
- **SimpleStaking**: Basic staking contract
- **SimpleFarm**: Basic yield farming contract
- **SimpleAirdrop**: Basic token airdrop contract
- **SimpleVault**: Basic token vault

All contracts use OpenZeppelin libraries where applicable for security and standards compliance.

## Testing

Run tests with:

```bash
npx hardhat test
```

## Development

### Compile Contracts

```bash
npx hardhat compile
```

### Clean Build

```bash
npx hardhat clean
```

## Security Best Practices

- Use environment variables for sensitive data
- Test on testnets before mainnet deployment
- Verify contract addresses after deployment
- Keep dependencies updated

## Support

For issues or questions, please check the Hardhat documentation or Base network resources.

## License

MIT