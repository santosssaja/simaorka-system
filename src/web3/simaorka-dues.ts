import { ethers } from "ethers";

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_DUES_CONTRACT_ADDRESS || "0x0000000000000000000000000000000000000000"; // Replace after deployment

const ABI = [
    "function payDues(string calldata organizationId, string calldata paymentRef) external payable",
    "event DuesPaid(address indexed payer, string organizationId, uint256 amount, string paymentRef)"
];

export const getDuesContract = (signer: ethers.JsonRpcSigner) => {
    if (CONTRACT_ADDRESS === "0x0000000000000000000000000000000000000000") {
        console.warn("Contract address not set");
    }
    return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
}

export const payDues = async (signer: ethers.JsonRpcSigner, orgId: string, amountEth: string, ref: string) => {
    const contract = getDuesContract(signer);
    const tx = await contract.payDues(orgId, ref, {
        value: ethers.parseEther(amountEth)
    });
    return tx;
}
