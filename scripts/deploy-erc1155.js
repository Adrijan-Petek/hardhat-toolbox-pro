const { ethers } = require("hardhat");

async function main() {
  const ERC1155Token = await ethers.getContractFactory("ERC1155Token");
  const uri = "https://example.com/api/token/{id}.json";

  const erc1155Token = await ERC1155Token.deploy(uri);

  await erc1155Token.deployed();

  console.log(`ERC1155 Token deployed to: ${erc1155Token.address}`);
  console.log(`URI: ${uri}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });