import { useLanguage } from "@/lib/i18n";
import { MOQ, SAMPLE_TIME, BULK_LEAD_TIME } from "@/lib/siteConfig";

export function Terms() {
  const { t } = useLanguage();
  const rows = [
    { label: t("terms.moq"), value: MOQ },
    { label: t("terms.products"), value: t("terms.products.value") },
    { label: t("terms.markets"), value: t("terms.markets.value") },
    { label: t("terms.sample"), value: SAMPLE_TIME },
    { label: t("terms.lead"), value: BULK_LEAD_TIME },
    { label: t("terms.origin"), value: t("terms.origin.value") },
  ].filter((r) => r.value);

  return (
    <section id="terms" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <div className="w-10 h-[2px] bg-primary mb-5" />
        <h2 className="text-xs tracking-[0.3em] uppercase text-primary mb-5">{t("terms.eyebrow")}</h2>
        <h3 className="text-4xl md:text-5xl font-serif text-[#0E1928] mb-12">{t("terms.title")}</h3>
        <dl className="divide-y divide-[#0E1928]/10 border-y border-[#0E1928]/10">
          {rows.map(({ label, value }) => (
            <div key={label} className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8 py-5">
              <dt className="text-xs uppercase tracking-widest text-[#0E1928]/45">{label}</dt>
              <dd className="md:col-span-2 text-[#0E1928]/75 font-light">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
