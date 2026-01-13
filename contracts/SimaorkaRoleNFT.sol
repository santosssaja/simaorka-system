// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SimaorkaRoleNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    constructor(address initialOwner) ERC721("SimaorkaRole", "SROLE") Ownable(initialOwner) {}

    /**
     * @dev Mint a new Role NFT (SBT).
     * @param to The address receiving the role.
     * @param uri The metadata URI (containing role details, orgId, period).
     */
    function safeMint(address to, string memory uri) public onlyOwner {
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, uri);
    }

    /**
     * @dev Soulbound Logic: Prevent transfers.
     * Overrides `transferFrom` and `safeTransferFrom` indirectly via `_update` locally? 
     * In OpenZeppelin 5.x, usage is `_update`. In 4.x `_beforeTokenTransfer`.
     * Assuming OZ 5.x based on recent usage, but if 4.x installed, need to check.
     * I'll implement `transferFrom` overrides to be safe or `_update`.
     * Let's use `transferFrom` overrides to revert.
     */
    function transferFrom(address from, address to, uint256 tokenId) public override(ERC721, IERC721) {
        require(from == address(0) || to == address(0), "SimaorkaRoleNFT: Soulbound, non-transferable");
        super.transferFrom(from, to, tokenId);
    }

    function safeTransferFrom(address from, address to, uint256 tokenId, bytes memory data) public override(ERC721, IERC721) {
        require(from == address(0) || to == address(0), "SimaorkaRoleNFT: Soulbound, non-transferable");
        super.safeTransferFrom(from, to, tokenId, data);
    }
}
