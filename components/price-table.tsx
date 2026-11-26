import { InfoHint } from "@/components/info-hint";
import type { PriceLine } from "@/lib/pricing";

type PriceTableProps = {
  caption: string;
  rows: readonly PriceLine[];
};

export function PriceTable({ caption, rows }: PriceTableProps) {
  return (
    <table className="w-full text-left">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-b border-[#cfd5d0]">
            <th scope="row" className="py-3.5 pr-3 text-[15px] font-normal text-text">
              {row.label}
            </th>
            <td className="py-3.5 text-right text-[15px] font-bold whitespace-nowrap text-green">
              {row.price}
            </td>
            <td className="w-9 py-3.5 pl-2">
              {row.hint && <InfoHint label={row.label}>{row.hint}</InfoHint>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
