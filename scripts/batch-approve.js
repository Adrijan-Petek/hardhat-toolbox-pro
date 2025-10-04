const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with token address

  // Array of spenders and amounts
  const spenders = ["0xSpender1", "0xSpender2"]; // Replace with spender addresses
  const amounts = [ethers.utils.parseUnits("1000", 18), ethers.utils.parseUnits("2000", 18)]; // Adjust amounts

  const erc20Abi = [
    "function approve(address spender, uint256 amount) returns (bool)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, signer);

  console.log("Starting batch approval...");

  for (let i = 0; i < spenders.length; i++) {
    console.log(`Approving ${ethers.utils.formatUnits(amounts[i], 18)} tokens for ${spenders[i]}`);
    const tx = await tokenContract.approve(spenders[i], amounts[i]);
    await tx.wait();
    console.log(`Approval ${i + 1} completed: ${tx.hash}`);
  }

  console.log("Batch approval completed.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });