import 'server-only'

import linguiConfig from './lingui.config'
import { I18n, Messages, setupI18n } from '@lingui/core'

const { locales } = linguiConfig
// optionally use a stricter union type
type SupportedLocales = string

async function loadCatalog(locale: SupportedLocales): Promise<{
  [k: string]: Messages
}> {
  let messages;
  try {
    const catalog = locale === 'ar' 
      ? await import('../locales/ar.js')
      : await import('../locales/en.js');
    messages = catalog.messages;
  } catch (e) {
    console.warn(`Could not load translations for locale ${locale}`);
    messages = {};
  }

  return {
    [locale]: messages
  }
}
const catalogs = await Promise.all(locales.map(loadCatalog))

// transform array of catalogs into a single object
export const allMessages = catalogs.reduce((acc, oneCatalog) => {
  return { ...acc, ...oneCatalog }
}, {})

type AllI18nInstances = { [K in SupportedLocales]: I18n }

export const allI18nInstances: AllI18nInstances = locales.reduce(
  (acc, locale) => {
    const messages = allMessages[locale as keyof typeof allMessages] ?? {}
    const i18n = setupI18n({
      locale,
      messages: { [locale]: messages }
    })
    return { ...acc, [locale]: i18n }
  },
  {} as AllI18nInstances
)

export const getI18nInstance = (locale: SupportedLocales): I18n => {
  if (!allI18nInstances[locale]) {
    console.warn(`No i18n instance found for locale "${locale}"`)
  }
  return allI18nInstances[locale]! || allI18nInstances['en']!
}
