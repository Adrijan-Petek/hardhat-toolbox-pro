const { ethers } = require("hardhat");

async function main() {
  const bridgeAddress = "0xYourBridgeAddress"; // Replace with deployed bridge address
  const tokenAddress = "0xYourTokenAddress"; // Replace with token address
  const recipient = "0xRecipientAddress"; // Replace with recipient address
  const amount = ethers.utils.parseUnits("100", 18); // Amount to claim
  const messageId = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("uniqueMessageId")); // Unique message ID

  const bridgeAbi = [
    "function claimTokens(address token, address recipient, uint256 amount, bytes32 messageId)"
  ];

  const bridge = new ethers.Contract(bridgeAddress, bridgeAbi, ethers.provider.getSigner());

  console.log(`Claiming ${ethers.utils.formatUnits(amount, 18)} tokens for ${recipient}`);

  const tx = await bridge.claimTokens(tokenAddress, recipient, amount, messageId);
  await tx.wait();

  console.log("Tokens claimed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });