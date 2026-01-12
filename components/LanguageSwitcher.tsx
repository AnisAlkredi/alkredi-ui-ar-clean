import Link from "next/link";
import type { Lang } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export default function LanguageSwitcher({ lang }: { lang: Lang }) {
  const isEn = lang === "en";

  // / = AR, /en = EN
  const hrefEn = "/en";
  const hrefAr = "/";

  const activeClass = "px-2 py-1 font-semibold text-[var(--accent)]";
  const idleClass = "px-2 py-1 text-white/80 hover:text-white";

  const EnLink = (
    <Link
      href={hrefEn}
      className={isEn ? activeClass : idleClass}
      aria-current={isEn ? "page" : undefined}
    >
      {t(lang, "lang.en")}
    </Link>
  );

  const ArLink = (
    <Link
      href={hrefAr}
      className={!isEn ? activeClass : idleClass}
      aria-current={!isEn ? "page" : undefined}
    >
      {t(lang, "lang.ar")}
    </Link>
  );

  return (
    <div className="inline-flex items-center rounded-full border border-brand bg-card backdrop-blur px-2 py-1 text-xs">
      {/* ترتيب طبيعي حسب اللغة */}
      {isEn ? (
        <>
          {EnLink}
          <span className="text-white/30">/</span>
          {ArLink}
        </>
      ) : (
        <>
          {ArLink}
          <span className="text-white/30">/</span>
          {EnLink}
        </>
      )}
    </div>
  );
}
