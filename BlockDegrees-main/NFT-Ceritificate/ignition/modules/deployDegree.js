const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("DegreeModule", (m) => {
  const degree = m.contract("DegreeToken");
  return { degree };
});