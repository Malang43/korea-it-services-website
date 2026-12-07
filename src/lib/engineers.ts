export interface Engineer {
  id: string;
  displayName: string;
  photo?: string;
  title: string;
  level: string;
  services: string[];
  skills: string[];
  certifications: string[];
  yearsExperience: number;
  languages: string[];
  regions: string[];
  publicationApproved: boolean;
  credentialsVerified: boolean;
  availability?: { label: string; verifiedUntil: string };
  rates: {
    hourly: number | null;
    halfDay: number | null;
    fullDay: number | null;
  };
}
/** Add only real profiles with documented publication consent. No production samples. */
export const engineers: readonly Engineer[] = [];
export const publishedEngineers = engineers.filter(
  (e) => e.publicationApproved,
);
