/** vue-i18n instance bound to the persisted interface locale. */
import { watch } from "vue";
import { createI18n } from "vue-i18n";

import { preferences } from "../State/Preferences.ts";
import { messages, type MessageSchema } from "./Messages.ts";

/** The app's i18n plugin; English is the fallback. */
export const i18n = createI18n<[MessageSchema], "en" | "ja", false>({
  legacy: false,
  locale: preferences.uiLocale,
  fallbackLocale: "en",
  messages,
});

watch(
  () => preferences.uiLocale,
  (locale) => {
    i18n.global.locale.value = locale;
    document.documentElement.lang = locale;
  },
  { immediate: true },
);
