const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with actual token address
  const spenderAddress = "0xSpenderAddress"; // Replace with spender address (e.g., DEX contract)
  const amount = ethers.utils.parseUnits("1000", 18); // Adjust amount and decimals

  const erc20Abi = [
    "function approve(address spender, uint256 amount) returns (bool)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, signer);

  console.log(`Approving ${ethers.utils.formatUnits(amount, 18)} tokens for ${spenderAddress}`);

  const tx = await tokenContract.approve(spenderAddress, amount);
  await tx.wait();

  console.log("Approval completed. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });