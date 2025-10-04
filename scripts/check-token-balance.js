const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();
  const tokenAddress = "0xYourERC20TokenAddress"; // Replace with actual token address
  const userAddress = signer.address; // Or specify another address

  const erc20Abi = [
    "function balanceOf(address owner) view returns (uint256)",
    "function decimals() view returns (uint8)",
    "function symbol() view returns (string)"
  ];

  const tokenContract = new ethers.Contract(tokenAddress, erc20Abi, ethers.provider);

  const balance = await tokenContract.balanceOf(userAddress);
  const decimals = await tokenContract.decimals();
  const symbol = await tokenContract.symbol();

  console.log(`Token Balance: ${ethers.utils.formatUnits(balance, decimals)} ${symbol}`);
  console.log(`Raw Balance: ${balance.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });