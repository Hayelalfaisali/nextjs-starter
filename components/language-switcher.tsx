"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLingui } from "@lingui/react/macro";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const { i18n } = useLingui();

  const switchLanguage = (locale: string) => {
    if (!pathname) return;
    const segments = pathname.split("/");
    // segments[0] is empty string because pathname starts with /
    // segments[1] is the current locale
    segments[1] = locale;
    router.push(segments.join("/"));
  };

  return (
    <div className="flex gap-1 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-md">
      <button
        onClick={() => switchLanguage("en")}
        disabled={i18n.locale === "en"}
        className={`px-3 py-1 text-sm rounded-sm transition-colors ${
          i18n.locale === "en"
            ? "bg-white dark:bg-zinc-800 shadow-sm cursor-default font-medium"
            : "hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => switchLanguage("ar")}
        disabled={i18n.locale === "ar"}
        className={`px-3 py-1 text-sm rounded-sm transition-colors ${
          i18n.locale === "ar"
            ? "bg-white dark:bg-zinc-800 shadow-sm cursor-default font-medium"
            : "hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
        }`}
      >
        AR
      </button>
    </div>
  );
}
