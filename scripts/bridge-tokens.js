const { ethers } = require("hardhat");

async function main() {
  const bridgeAddress = "0xYourBridgeAddress"; // Replace with deployed bridge address
  const tokenAddress = "0xYourTokenAddress"; // Replace with token to bridge
  const amount = ethers.utils.parseUnits("100", 18); // Amount to bridge
  const targetChainId = 1; // Target chain ID (e.g., Ethereum mainnet)

  const bridgeAbi = [
    "function lockTokens(address token, uint256 amount, uint256 targetChainId)"
  ];

  const bridge = new ethers.Contract(bridgeAddress, bridgeAbi, ethers.provider.getSigner());

  console.log(`Bridging ${ethers.utils.formatUnits(amount, 18)} tokens to chain ${targetChainId}`);

  const tx = await bridge.lockTokens(tokenAddress, amount, targetChainId);
  await tx.wait();

  console.log("Tokens locked for bridging.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });