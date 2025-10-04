// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SimpleVRF {
    address public owner;
    uint256 public randomNumber;

    event RandomRequested(uint256 requestId);
    event RandomFulfilled(uint256 requestId, uint256 randomNumber);

    constructor() {
        owner = msg.sender;
    }

    function requestRandom() public returns (uint256) {
        uint256 requestId = uint256(keccak256(abi.encodePacked(block.timestamp, msg.sender)));
        emit RandomRequested(requestId);
        return requestId;
    }

    function fulfillRandom(uint256 requestId, uint256 _randomNumber) public {
        require(msg.sender == owner, "Not owner");
        randomNumber = _randomNumber;
        emit RandomFulfilled(requestId, _randomNumber);
    }

    function getRandom() public view returns (uint256) {
        return randomNumber;
    }
}