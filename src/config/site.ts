/**
 * Launch configuration. Empty strings are undecided.
 * `npm run check:launch` fails until every field below `name` is filled in.
 * Do not invent a company, address, price, or retention period here.
 */
export const siteConfig = {
  name: "MealPlanner",
  /** Digits only, as in https://apps.apple.com/app/id1234567890 */
  appStoreId: "",
  supportEmail: "",
  legalCompanyName: "",
  /** Shown as written on the privacy policy. Empty keeps that page a draft. */
  supportDataRetention: "",
  /** Shown as written. Empty keeps the legal pages a draft. */
  legalEffectiveDate: "",
} as const;

export type SiteConfig = {
  [Key in keyof typeof siteConfig]: string;
};

export const launchFields = [
  { key: "appStoreId", label: "App Store ID" },
  { key: "supportEmail", label: "Support email" },
  { key: "legalCompanyName", label: "Legal company name" },
  { key: "supportDataRetention", label: "Support data retention" },
  { key: "legalEffectiveDate", label: "Legal effective date" },
] as const satisfies ReadonlyArray<{ key: keyof SiteConfig; label: string }>;

export function isBlank(value: string): boolean {
  return value.trim().length === 0;
}

export function emptyLaunchFields(): Array<{ key: string; label: string }> {
  return launchFields.filter((field) => isBlank(siteConfig[field.key]));
}

/**
 * The address the site is published at, with any subfolder and no trailing slash. The deploy
 * workflow passes it in from the repository's Pages settings. Null in local builds.
 */
export function siteUrl(): string | null {
  const url = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");
  return url.length > 0 ? url.replace(/^http:/, "https:") : null;
}

export function appStoreUrl(id: string = siteConfig.appStoreId): string | null {
  const trimmed = id.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  return `https://apps.apple.com/app/id${trimmed}`;
}

export function supportEmail(): string | null {
  const email = siteConfig.supportEmail.trim();
  return email.length > 0 ? email : null;
}

export function privacyIsDraft(): boolean {
  return (
    isBlank(siteConfig.legalCompanyName) ||
    isBlank(siteConfig.legalEffectiveDate) ||
    isBlank(siteConfig.supportDataRetention)
  );
}

export function termsAreDraft(): boolean {
  return isBlank(siteConfig.legalCompanyName) || isBlank(siteConfig.legalEffectiveDate);
}

export function privacyDraftGaps(): string[] {
  const gaps: string[] = [];
  if (isBlank(siteConfig.legalCompanyName)) gaps.push("a legal company name");
  if (isBlank(siteConfig.legalEffectiveDate)) gaps.push("an effective date");
  if (isBlank(siteConfig.supportDataRetention)) gaps.push("how long support requests are kept");
  return gaps;
}

export function termsDraftGaps(): string[] {
  const gaps: string[] = [];
  if (isBlank(siteConfig.legalCompanyName)) gaps.push("a legal company name");
  if (isBlank(siteConfig.legalEffectiveDate)) gaps.push("an effective date");
  return gaps;
}
