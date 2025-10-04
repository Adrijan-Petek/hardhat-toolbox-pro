// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract SimpleFarm {
    address public owner;
    IERC20 public stakingToken;
    IERC20 public rewardToken;
    mapping(address => uint256) public stakedBalances;
    uint256 public totalStaked;
    uint256 public rewardRate = 100; // Rewards per staked token

    event Deposited(address indexed user, uint256 amount);
    event Harvested(address indexed user, uint256 amount);

    constructor(address _stakingToken, address _rewardToken) {
        owner = msg.sender;
        stakingToken = IERC20(_stakingToken);
        rewardToken = IERC20(_rewardToken);
    }

    function deposit(uint256 amount) public {
        stakingToken.transferFrom(msg.sender, address(this), amount);
        stakedBalances[msg.sender] += amount;
        totalStaked += amount;
        emit Deposited(msg.sender, amount);
    }

    function harvest() public {
        uint256 rewards = calculateRewards(msg.sender);
        require(rewards > 0, "No rewards available");
        stakedBalances[msg.sender] = 0; // Reset staked for simplicity
        totalStaked -= stakedBalances[msg.sender];
        rewardToken.transfer(msg.sender, rewards);
        emit Harvested(msg.sender, rewards);
    }

    function calculateRewards(address user) public view returns (uint256) {
        return stakedBalances[user] * rewardRate;
    }
}