const { ethers } = require("hardhat");

async function main() {
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with token address
  const ownerAddress = "0xOwnerAddress"; // Replace with owner address
  const spenderAddress = "0xSpenderAddress"; // Replace with spender address

  const erc20Abi = [
    "function allowance(address owner, address spender) view returns (uint256)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, ethers.provider);

  const allowance = await tokenContract.allowance(ownerAddress, spenderAddress);

  console.log(`Allowance: ${ethers.utils.formatUnits(allowance, 18)} tokens`);
  console.log(`Raw Allowance: ${allowance.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });