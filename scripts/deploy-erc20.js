const { ethers } = require("hardhat");

async function main() {
  const ERC20Token = await ethers.getContractFactory("ERC20Token");
  const name = "MyToken";
  const symbol = "MTK";
  const initialSupply = ethers.utils.parseUnits("1000000", 18); // 1 million tokens

  const erc20Token = await ERC20Token.deploy(name, symbol, initialSupply);

  await erc20Token.deployed();

  console.log(`ERC20 Token deployed to: ${erc20Token.address}`);
  console.log(`Name: ${name}`);
  console.log(`Symbol: ${symbol}`);
  console.log(`Initial Supply: ${ethers.utils.formatUnits(initialSupply, 18)}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });