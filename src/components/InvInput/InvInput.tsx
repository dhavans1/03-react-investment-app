import { invInputInfo } from "../../constants/constant";
import type { IInvInput } from "../../interfaces/invInput.interface";

export default function InvInput({
  initInput,
  setInvInput,
}: {
  initInput: IInvInput;
  setInvInput: any;
}) {
  let input = initInput;

  function onChange(event: any, id: string) {
    const val = Number(event.target.value);

    switch (id) {
      case invInputInfo[0].id:
        input.initialInvestment = val;
        break;
      case invInputInfo[1].id:
        input.annualInvestment = val;
        break;
      case invInputInfo[2].id:
        input.expectedReturn = val;
        break;
      case invInputInfo[3].id:
        input.duration = val;
        break;
    }
    setInvInput(input);
    return event.target.value;
  }

  return (
    <section id="user-input" className="input-group">
      {invInputInfo.map((inp, i) => (
        <div key={`input container + ${i}`}>
          <label key={`input label + ${i}`} htmlFor={inp.id}>
            {inp.label}
          </label>
          <input
            key={`input + ${i}`}
            id={inp.id}
            type="number"
            min={inp.min}
            max={inp.max}
            onChange={(event) => onChange(event, inp.id)}
          />
        </div>
      ))}
    </section>
  );
}
