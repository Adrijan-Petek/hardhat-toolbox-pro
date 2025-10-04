const { ethers } = require("hardhat");

async function main() {
  const ERC721Token = await ethers.getContractFactory("ERC721Token");
  const name = "MyNFT";
  const symbol = "MNFT";

  const erc721Token = await ERC721Token.deploy(name, symbol);

  await erc721Token.deployed();

  console.log(`ERC721 Token deployed to: ${erc721Token.address}`);
  console.log(`Name: ${name}`);
  console.log(`Symbol: ${symbol}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });