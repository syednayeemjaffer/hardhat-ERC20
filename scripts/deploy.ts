import { error } from "console";
import { network } from "hardhat";

async function main() {
  const { ethers } = await network.connect();

  console.log("Connected to Hardhat OP (Optimism simulated chain)");

  const [deployer] = await ethers.getSigners();
  console.log("🚀 Deploying MyToken with account:", deployer.address);

  const initialSupply = 1000n;

  const MyToken = await ethers.getContractFactory("MyToken");

  console.log("📦 Deploying MyToken to OP simulated chain...");

  const myToken = await MyToken.deploy(initialSupply);

  await myToken.waitForDeployment();

  const tokenAddress = await myToken.getAddress();
  console.log("✅ MyToken deployed successfully at:", tokenAddress);

  // 8️⃣ Check deployer’s initial balance
  const balance = await myToken.balanceOf(deployer.address);
  console.log(`💰 Deployer balance: ${balance.toString()} MTK`);

  console.log("🎉 Deployment complete on Optimism simulated chain!");
}

main().catch((err) => {
  console.log("Deployment failed: ", error);
  process.exitCode = 1;
});
