const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with token address
  const spenderAddress = "0xSpenderAddress"; // Replace with spender address
  const amount = ethers.utils.parseUnits("1000", 18); // Amount to approve

  const erc20Abi = [
    "function approve(address spender, uint256 amount) returns (bool)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, signer);

  console.log(`Setting approval for ${spenderAddress} to spend ${ethers.utils.formatUnits(amount, 18)} tokens`);

  const tx = await tokenContract.approve(spenderAddress, amount);
  await tx.wait();

  console.log("Approval set. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });