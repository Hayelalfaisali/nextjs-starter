import { defineConfig } from "@lingui/cli";
import { formatter } from "@lingui/format-po";

export default defineConfig({
  locales: ["en", "ar"],
  sourceLocale: "en",
  format: formatter(),
  catalogs: [
    {
      path: "<rootDir>/../locales/{locale}",
      include: ["<rootDir>/../app", "<rootDir>/../components"],
    },
  ],
});
