const { ethers } = require("hardhat");

async function main() {
  const nftAddress = "0xYourERC721TokenAddress"; // Replace with actual NFT contract address
  const tokenId = 1; // Specify token ID to check

  const erc721Abi = [
    "function ownerOf(uint256 tokenId) view returns (address)"
  ];

  const nftContract = new ethers.Contract(nftAddress, erc721Abi, ethers.provider);

  const owner = await nftContract.ownerOf(tokenId);

  console.log(`Owner of NFT with token ID ${tokenId}: ${owner}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });