const { ethers } = require("hardhat");

async function main() {
  const uniswapPositionManagerAddress = "0xC36442b4a4522E871399CD717aBDD847Ab11FE88"; // NonfungiblePositionManager on Base
  const token0 = "0x4200000000000000000000000000000000000006"; // WETH
  const token1 = "0xYourTokenAddress"; // Other token
  const fee = 3000; // 0.3%
  const amount0Desired = ethers.utils.parseEther("0.1");
  const amount1Desired = ethers.utils.parseUnits("100", 18); // Adjust
  const amount0Min = 0;
  const amount1Min = 0;
  const deadline = Math.floor(Date.now() / 1000) + 60 * 20;

  const positionManagerAbi = [
    "function mint((address token0, address token1, uint24 fee, int24 tickLower, int24 tickUpper, uint256 amount0Desired, uint256 amount1Desired, uint256 amount0Min, uint256 amount1Min, address recipient, uint256 deadline)) external returns (uint256 tokenId, uint128 liquidity, uint256 amount0, uint256 amount1)"
  ];

  const positionManager = new ethers.Contract(uniswapPositionManagerAddress, positionManagerAbi, ethers.provider.getSigner());

  const params = {
    token0: token0,
    token1: token1,
    fee: fee,
    tickLower: -887220, // Adjust ticks
    tickUpper: 887220,
    amount0Desired: amount0Desired,
    amount1Desired: amount1Desired,
    amount0Min: amount0Min,
    amount1Min: amount1Min,
    recipient: ethers.provider.getSigner().getAddress(),
    deadline: deadline
  };

  console.log("Adding liquidity to Uniswap V3...");

  const tx = await positionManager.mint(params);
  const receipt = await tx.wait();

  console.log("Liquidity added. Transaction hash:", tx.hash);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });