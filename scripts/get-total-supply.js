const { ethers } = require("hardhat");

async function main() {
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with token address

  const erc20Abi = [
    "function totalSupply() view returns (uint256)",
    "function decimals() view returns (uint8)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, ethers.provider);

  const totalSupply = await tokenContract.totalSupply();
  const decimals = await tokenContract.decimals();

  console.log(`Total Supply: ${ethers.utils.formatUnits(totalSupply, decimals)}`);
  console.log(`Raw Total Supply: ${totalSupply.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });