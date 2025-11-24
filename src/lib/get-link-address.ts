import { Locale } from "../../i18n-config";

export const getLinkAddress = (locale: Locale, link: string) => {
  return locale + link;
};
