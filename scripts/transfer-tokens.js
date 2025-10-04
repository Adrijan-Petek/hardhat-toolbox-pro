const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with actual token address
  const recipientAddress = "0xRecipientAddress"; // Replace with recipient address
  const amount = ethers.utils.parseUnits("100", 18); // Adjust amount and decimals

  const erc20Abi = [
    "function transfer(address to, uint256 amount) returns (bool)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, signer);

  console.log(`Transferring ${ethers.utils.formatUnits(amount, 18)} tokens to ${recipientAddress}`);

  const tx = await tokenContract.transfer(recipientAddress, amount);
  await tx.wait();

  console.log("Transfer completed. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });