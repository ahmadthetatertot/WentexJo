import { useLanguage } from "@/lib/i18n";
import { FACTORY_PHOTOS } from "@/lib/siteConfig";

export function FactoryGallery() {
  const { t } = useLanguage();
  if (FACTORY_PHOTOS.length === 0) return null;
  return (
    <section id="factory" className="py-24 md:py-32 bg-[#FAF8F4]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="w-10 h-[2px] bg-primary mb-5" />
        <h2 className="text-xs tracking-[0.3em] uppercase text-primary mb-5">{t("factory.eyebrow")}</h2>
        <h3 className="text-4xl md:text-5xl font-serif text-[#0E1928] mb-12">{t("factory.title")}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FACTORY_PHOTOS.map(({ src, alt }) => (
            <img key={src} src={src} alt={alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
          ))}
        </div>
      </div>
    </section>
  );
}
