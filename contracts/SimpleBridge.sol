// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract SimpleBridge {
    address public owner;
    mapping(address => mapping(address => uint256)) public lockedTokens;
    mapping(bytes32 => bool) public processedMessages;

    event TokensLocked(address indexed token, address indexed sender, uint256 amount, uint256 targetChainId);
    event TokensClaimed(address indexed token, address indexed recipient, uint256 amount, bytes32 messageId);

    constructor() {
        owner = msg.sender;
    }

    function lockTokens(address token, uint256 amount, uint256 targetChainId) public {
        IERC20(token).transferFrom(msg.sender, address(this), amount);
        lockedTokens[token][msg.sender] += amount;
        emit TokensLocked(token, msg.sender, amount, targetChainId);
    }

    function claimTokens(address token, address recipient, uint256 amount, bytes32 messageId) public {
        require(msg.sender == owner, "Not owner");
        require(!processedMessages[messageId], "Message already processed");

        processedMessages[messageId] = true;
        IERC20(token).transfer(recipient, amount);
        emit TokensClaimed(token, recipient, amount, messageId);
    }
}