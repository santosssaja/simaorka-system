import { ethers } from "ethers";

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_ROLE_NFT_ADDRESS || "0x0000000000000000000000000000000000000000";

const ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function tokenURI(uint256 tokenId) view returns (string)",
    "function safeMint(address to, string memory uri) public"
];

// Check if user holds any Role NFT (SBT)
export const checkRoleConfig = async (signer: ethers.JsonRpcSigner | ethers.BrowserProvider, userAddress: string) => {
    // If mocking or no contract:
    if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
        return false;
    }

    try {
        const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
        const balance = await contract.balanceOf(userAddress);
        return balance > 0;
    } catch (e) {
        console.error("Error checking role NFT", e);
        return false;
    }
}
