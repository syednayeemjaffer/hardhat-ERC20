import { network } from "hardhat";

async function main() {
  // Connect to the SAME network as deploy.ts
  const { ethers } = await network.connect();

  const [owner, receiver] = await ethers.getSigners();

  // Replace with deployed contract address
  const tokenAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const MyToken = await ethers.getContractFactory("MyToken");
  const myToken = await MyToken.attach(tokenAddress);

  console.log(`✅ Connected to MyToken at ${tokenAddress}`);

  // ---- Interaction 1: Transfer 500 tokens ----
  console.log("💸 Transfer 500 tokens from owner → receiver");
  let tx = await myToken.connect(owner).transfer(receiver.address, 500n);
  await tx.wait();

  // ---- Interaction 2: Burn 250 tokens ----
  console.log("🔥 Burn 250 tokens from receiver");
  tx = await myToken.connect(receiver).burn(250n);
  await tx.wait();

  // ---- Interaction 3: Mint 150 tokens ----
  console.log("🪙 Mint 150 tokens to receiver");
  tx = await myToken.connect(owner).mint(receiver.address, 150n);
  await tx.wait();

  // ---- Final Balances ----
  const ownerBal = await myToken.balanceOf(owner.address);
  const receiverBal = await myToken.balanceOf(receiver.address);

  console.log(`🏦 Owner balance: ${ownerBal.toString()} MTK`);
  console.log(`👤 Receiver balance: ${receiverBal.toString()} MTK`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});