import { Heart } from "lucide-react";
import { useI18n } from "../../i18n";

export function AdoptionPage() {
  const { t } = useI18n();

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <h1 className="m-0 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
        {t("adoption")}
      </h1>
      <section className="mt-8 flex flex-col gap-4 rounded-card bg-primary-soft p-6 md:flex-row md:items-center md:gap-6 md:p-10">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-primary">
          <Heart aria-hidden size={26} />
        </span>
        <div>
          <h2 className="m-0 text-xl font-bold text-ink">{t("adoptionBannerTitle")}</h2>
          <p className="mb-0 mt-2 max-w-2xl text-base leading-7 text-graphite">
            {t("adoptionBannerDescription")}
          </p>
        </div>
      </section>
    </main>
  );
}
