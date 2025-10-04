const { ethers } = require("hardhat");

async function main() {
  const uniswapPositionManagerAddress = "0xC36442b4a4522E871399CD717aBDD847Ab11FE88"; // NonfungiblePositionManager on Base
  const tokenId = 1; // Replace with position token ID
  const liquidity = 1000000; // Amount of liquidity to remove
  const amount0Min = 0;
  const amount1Min = 0;
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20;

  const positionManagerAbi = [
    "function decreaseLiquidity((uint256 tokenId, uint128 liquidity, uint256 amount0Min, uint256 amount1Min, uint256 deadline)) external returns (uint256 amount0, uint256 amount1)"
  ];

  const positionManager = new ethers.Contract(uniswapPositionManagerAddress, positionManagerAbi, ethers.provider.getSigner());

  const params = {
    tokenId: tokenId,
    liquidity: liquidity,
    amount0Min: amount0Min,
    amount1Min: amount1Min,
    deadline: deadline
  };

  console.log(`Removing liquidity from position ${tokenId}...`);

  const tx = await positionManager.decreaseLiquidity(params);
  const receipt = await tx.wait();

  console.log("Liquidity removed. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });