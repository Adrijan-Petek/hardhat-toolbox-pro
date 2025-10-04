const { ethers } = require("hardhat");

async function main() {
  const oracleAddress = "0xYourOracleAddress"; // Replace with deployed oracle address
  const symbol = "ETH/USD"; // Replace with symbol
  const price = 200000000000; // Price in wei (2000 * 10^8 for 8 decimals)

  const oracleAbi = [
    "function updatePrice(string symbol, uint256 price)"
  ];

  const oracle = new ethers.Contract(oracleAddress, oracleAbi, ethers.provider.getSigner());

  console.log(`Updating price for ${symbol} to ${price}`);

  const tx = await oracle.updatePrice(symbol, price);
  await tx.wait();

  console.log("Price updated.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });