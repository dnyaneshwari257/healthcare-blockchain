const hre = require("hardhat");

async function main() {
  const Contract = await hre.ethers.getContractFactory("CertificateStore");
  const contract = await Contract.deploy();

  await contract.waitForDeployment();

  console.log("Contract deployed at:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});