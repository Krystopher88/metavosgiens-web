import { ArrowLink } from "@/components/arrow-link";
import { Eyebrow } from "@/components/eyebrow";
import { PriceTable } from "@/components/price-table";
import { SECTION_PADDING, SECTION_TITLE } from "@/lib/design";
import { PRICE_NOTE, SERVICE_PRICING } from "@/lib/pricing";

const SUBTITLE = "font-heading text-[19px] leading-[1.25] font-extrabold text-text";

type ServicePricingProps = {
  path: string;
};

export function ServicePricing({ path }: ServicePricingProps) {
  const pricing = SERVICE_PRICING.find((entry) => entry.href === path);
  if (!pricing) return null;

  return (
    <section
      className={`grid grid-cols-1 gap-10 bg-[#eef0ec] md:grid-cols-[0.95fr_1.05fr] md:gap-20 ${SECTION_PADDING}`}
    >
      <div className="md:sticky md:top-[110px] md:self-start">
        <Eyebrow>Prix d&apos;entrée</Eyebrow>
        <h2 className={`mt-4 leading-[1.1] text-text ${SECTION_TITLE}`}>Mes tarifs</h2>
        <p className="mt-4 max-w-[420px] text-base text-[#3c4a54] md:text-lg">
          Survolez ou touchez le « ? » pour le détail de chaque ligne.
        </p>
        <p className="mt-3 max-w-[420px] text-xs text-[#5a6870]">{PRICE_NOTE}</p>
        <div className="mt-5">
          <ArrowLink href="/tarif">Voir tous les tarifs</ArrowLink>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-10">
        <PriceTable caption={`Tarifs : ${pricing.title}`} rows={pricing.lines} />
        {pricing.options && (
          <div>
            <h3 className={SUBTITLE}>Options à prix fixe</h3>
            <div className="mt-3">
              <PriceTable caption="Options à prix fixe" rows={pricing.options} />
            </div>
          </div>
        )}
        {pricing.monthly && (
          <div>
            <h3 className={SUBTITLE}>
              {pricing.monthly.length > 1 ? "Forfaits mensuels" : "Forfait mensuel"}
            </h3>
            <div className="mt-3">
              <PriceTable caption="Forfaits mensuels" rows={pricing.monthly} />
            </div>
            {pricing.monthlyNote && (
              <p className="mt-3 text-sm text-[#3c4a54]">{pricing.monthlyNote}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
