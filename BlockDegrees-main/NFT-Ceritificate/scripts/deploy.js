const hre = require("hardhat");

async function main() {
  console.log("Deploying DegreeToken contract...");
  
  const DegreeToken = await hre.ethers.getContractFactory("DegreeToken");
  const degreeToken = await DegreeToken.deploy();
  
  await degreeToken.waitForDeployment();
  
  console.log("DegreeToken deployed to:", await degreeToken.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});