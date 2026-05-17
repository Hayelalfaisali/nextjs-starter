import Image from "next/image";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { LanguageSwitcher } from "@/components/language-switcher";
import { setI18n } from "@lingui/react/server";
import { getI18nInstance } from "../../lib/i18n";
import { Trans } from "@lingui/react/macro";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const i18n = getI18nInstance(lang);
  setI18n(i18n);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black relative min-h-screen">
      <div className="absolute top-4 right-4 flex items-center gap-4">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
      <h1 className="text-4xl font-bold dark:text-white">
        <Trans>Welcome to Lingui v6</Trans>
      </h1>
    </div>
  );
}
