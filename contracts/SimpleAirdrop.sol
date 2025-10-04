// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract SimpleAirdrop {
    address public owner;
    IERC20 public token;
    mapping(address => bool) public hasClaimed;
    uint256 public claimAmount;

    event Claimed(address indexed user, uint256 amount);

    constructor(address _token, uint256 _claimAmount) {
        owner = msg.sender;
        token = IERC20(_token);
        claimAmount = _claimAmount;
    }

    function claim() public {
        require(!hasClaimed[msg.sender], "Already claimed");
        require(token.balanceOf(address(this)) >= claimAmount, "Insufficient tokens");

        hasClaimed[msg.sender] = true;
        token.transfer(msg.sender, claimAmount);
        emit Claimed(msg.sender, claimAmount);
    }

    function addTokens(uint256 amount) public {
        require(msg.sender == owner, "Not owner");
        token.transferFrom(msg.sender, address(this), amount);
    }
}