import type { Text } from "./i18n";
import type { Language } from "./model";
import { tr } from "./i18n";
export const categories: Record<string, Text> = {
  opening: ["Стартовый баланс", "Boshlang‘ich balans", "Starting balance"],
  food: ["Еда", "Oziq-ovqat", "Food"],
  transport: ["Транспорт", "Transport", "Transport"],
  study: ["Учёба", "Ta’lim", "Education"],
  leisure: ["Отдых", "Dam olish", "Leisure"],
  gift: ["Подарки", "Sovg‘alar", "Gifts"],
  other: ["Другое", "Boshqa", "Other"],
};
export const categoryLabel = (key: string, lang: Language) =>
  key.startsWith("cat:") && categories[key.slice(4)] ? tr(categories[key.slice(4)], lang) : key;
