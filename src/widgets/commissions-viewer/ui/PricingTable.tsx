import type { PricingTable as PricingTableType, PriceRow, PriceStage } from "@entities/commission";
import { PRICE_STAGE_LABELS } from "@entities/commission";

export type Choice = { row: PriceRow; stage: PriceStage };

/** Applies a discount to a price range: "$8-12" at 25% off is "$6-9". Anything else is returned as it is. */
export function applyDiscount(price: string, percent = 0): string {
  const range = price.match(/^\$(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/);
  if (!range || !percent) return price;
  const [low, high] = [range[1], range[2]].map((n) => Math.round(parseFloat(n) * (1 - percent / 100)));
  return `$${low}-${high}`;
}

type Props = {
  table: PricingTableType;
  choice: Choice;
  onChoose: (choice: Choice) => void;
};

/** Every price is a button: picking one fills in the order card. */
export default function PricingTable({ table, choice, onChoose }: Props) {
  return (
    <table className="prices">
      <thead>
        <tr>
          <th scope="col">Type</th>
          {table.stages.map((stage) => <th key={stage} scope="col">{PRICE_STAGE_LABELS[stage]}</th>)}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row.id}>
            <th scope="row">{row.type}</th>
            {table.stages.map((stage) => {
              const price = row.prices[stage];
              if (!price) return <td key={stage}>—</td>;
              const final = applyDiscount(price, table.discountPercent);
              return (
                <td key={stage}>
                  <button
                    type="button"
                    className="price"
                    aria-pressed={choice.row.id === row.id && choice.stage === stage}
                    aria-label={`${row.type}, ${PRICE_STAGE_LABELS[stage]}: ${final}`}
                    onClick={() => onChoose({ row, stage })}
                  >
                    {final !== price && <s>{price}</s>}
                    {final}
                  </button>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
