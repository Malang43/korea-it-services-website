export type Locale = "en" | "ko";

export type Localized<T> = Record<Locale, T>;

export type PageDefinition = {
  slug: string;
  title: Localized<string>;
  description: Localized<string>;
  stage: 2 | 3 | 4;
};

export type NavigationItem = {
  slug: string;
  label: Localized<string>;
};
