import "./App.css";
import InvInput from "./components/InvInput/InvInput";
import InvResult from "./components/InvResult/InvResult";
import { useState } from "react";
import type { IInvInput } from "./interfaces/invInput.interface";
import Header from "./components/Header/Header";

function App() {
  const [invInput, setInvInput] = useState<IInvInput>({
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0,
  });

  function handleInvInput(inp: IInvInput) {
    const deepCopyInp: IInvInput = { ...inp };
    setInvInput(deepCopyInp);
  }

  return (
    <>
      <Header />

      <InvInput
        initInput={invInput}
        setInvInput={(inp: IInvInput) => handleInvInput(inp)}
      ></InvInput>

      <InvResult invInput={invInput}></InvResult>
    </>
  );
}

export default App;
