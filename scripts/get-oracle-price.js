const { ethers } = require("hardhat");

async function main() {
  const oracleAddress = "0xYourOracleAddress"; // Replace with deployed oracle address
  const symbol = "ETH/USD"; // Replace with symbol

  const oracleAbi = [
    "function getPrice(string symbol) view returns (uint256)"
  ];

  const oracle = new ethers.Contract(oracleAddress, oracleAbi, ethers.provider);

  const price = await oracle.getPrice(symbol);

  console.log(`Price for ${symbol}: ${price.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });