import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("MyTokenModule", (m:any) => {
  const initialSupply = 1000n;

  const myToken = m.contract("MyToken", [initialSupply]);

  const owner = m.getAccount(0);
  const receiver = m.getAccount(1);

  return { myToken, owner, receiver };
});
