import { resTableHeaders } from "../../constants/constant";
import type { IInvInput } from "../../interfaces/invInput.interface";
import type { IInvResult } from "../../interfaces/invResult.interface";
import { calculateInvestmentResults, formatter } from "../../utils/investment";

export default function InvResult({ invInput }: { invInput: IInvInput }) {
  const invResult: IInvResult[] = calculateInvestmentResults(invInput);
  // Calculate total interest for each year
  invResult.forEach((v, i) => {
    v.totalInterest =
      i === 0 ? v.interest : v.interest + (invResult[i - 1].totalInterest ?? 0);
    v.invCap = v.valueEndOfYear - v.totalInterest;
  });
  return (
    <section>
      {invResult.length && (
        <table id="result">
          <thead>
            <tr>
              {resTableHeaders.map((h) => (
                <th>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invResult.map((row) => (
              <tr>
                <td>
                  <span>{row.year}</span>
                </td>
                <td>
                  <span>
                    {formatter.format(row.valueEndOfYear) ??
                      formatter.format(0)}
                  </span>
                </td>
                <td>
                  <span>{formatter.format(row.interest)}</span>
                </td>
                <td>
                  <span>{formatter.format(row.totalInterest ?? 0)}</span>
                </td>
                <td>
                  <span>{formatter.format(row.invCap ?? 0)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
