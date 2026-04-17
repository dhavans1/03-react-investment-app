import invCalcLogo from "./assets/investment-calculator-logo.png";
import "./App.css";
import InvInput from "./components/InvInput/InvInput";
import InvResult from "./components/InvResult/InvResult";
import { useState } from "react";
import type { IInvInput } from "./interfaces/invInput.interface";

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
      <section id="header">
        <img
          src={invCalcLogo}
          width="170"
          height="179"
          alt="Investment Calculator image"
        />
        <h1 id="header">Investment Calculator</h1>
      </section>
      <section id="user-input">
        <InvInput
          initInput={invInput}
          setInvInput={(inp: IInvInput) => handleInvInput(inp)}
        ></InvInput>
      </section>
      <section>
        <InvResult invInput={invInput}></InvResult>
      </section>
    </>
  );
}

export default App;
