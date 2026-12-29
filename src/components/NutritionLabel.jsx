/**
 * Renders an authentic, print-sharp Nutrition Facts panel matching the official
 * Frost Farms packaging specification PDF (100 gm, Per Ser., %RDA).
 */
export default function NutritionLabel({ flavor }) {
  const rows = flavor.nutritionFacts || [];

  return (
    <div className="mx-auto w-full max-w-[380px] rounded-[18px] bg-white p-4 shadow-[0_14px_36px_-14px_rgba(13,74,43,0.16)] ring-1 ring-[#0D4A2B]/15">
      <div className="overflow-hidden border-2 border-[#111827] bg-white text-[#111827]">
        {/* Header */}
        <div className="flex items-end justify-between border-b-[3px] border-[#111827] px-3 pt-2.5 pb-1.5">
          <div>
            <p className="font-display text-2xl leading-none font-black tracking-tight">
              Nutritional Facts
            </p>
            <p className="mt-1 text-[10px] font-bold tracking-wide text-[#374151] uppercase">
              {flavor.name} • Net Wt. {flavor.weight}
            </p>
          </div>
          <span className="text-right text-[9px] leading-tight font-bold text-[#374151]">
            *Approx
            <br />
            value
          </span>
        </div>

        {/* Column Titles */}
        <div className="grid grid-cols-12 items-center border-b-2 border-[#111827] bg-[#F9FAFB] px-3 py-1.5 text-[11px] font-black">
          <span className="col-span-5">Serving Size</span>
          <span className="col-span-2 text-right">100 gm</span>
          <span className="col-span-3 text-right">Per Ser.</span>
          <span className="col-span-2 text-right">%RDA</span>
        </div>

        {/* Data Rows */}
        <div className="divide-y divide-[#D1D5DB]">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-12 items-center px-3 py-1.5 text-xs"
            >
              <span className="col-span-5 font-semibold text-[#111827]">
                {row.label}
              </span>
              <span className="col-span-2 text-right font-bold tabular-nums text-[#111827]">
                {row.per100}
              </span>
              <span className="col-span-3 text-right font-bold tabular-nums text-[#111827]">
                {row.perServ}
              </span>
              <span className="col-span-2 text-right font-bold tabular-nums text-[#374151]">
                {row.rda || ''}
              </span>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <div className="border-t-2 border-[#111827] bg-[#F9FAFB] px-3 py-1.5">
          <p className="text-[10px] font-medium text-[#374151]">
            *The % daily value are based on one 2000 calories diet.
          </p>
        </div>
      </div>
    </div>
  );
}
