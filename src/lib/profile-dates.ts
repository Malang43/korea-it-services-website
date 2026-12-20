/** Only populate from a verified human content edit; never use build/deploy time. */
export type VerifiedProfileDates = Readonly<{
  dateCreated?: string;
  dateModified?: string;
}>;

// The historical source revision records a day, but no verified time or zone.
const verifiedProfileDates: Readonly<Record<string, VerifiedProfileDates>> = {};

/** Require a real calendar date and an explicit ISO 8601 timezone. */
export function isProfileDateTime(value: string): boolean {
  const match = /^(\d{4}-\d{2}-\d{2})T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(?:\.\d{1,3})?(Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(value);
  if (!match || !Number.isFinite(Date.parse(value))) return false;
  return new Date(`${match[1]}T00:00:00Z`).toISOString().slice(0, 10) === match[1];
}

export function profileDates(dates: VerifiedProfileDates = {}): VerifiedProfileDates {
  const dateCreated = dates.dateCreated && isProfileDateTime(dates.dateCreated) ? dates.dateCreated : undefined;
  const dateModified = dates.dateModified && isProfileDateTime(dates.dateModified) ? dates.dateModified : undefined;
  return {
    ...(dateCreated ? { dateCreated } : {}),
    ...(dateModified && (!dateCreated || Date.parse(dateModified) >= Date.parse(dateCreated)) ? { dateModified } : {}),
  };
}

export function engineerProfileDates(id: string): VerifiedProfileDates {
  return profileDates(verifiedProfileDates[id]);
}
