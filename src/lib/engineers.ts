import publishedRecords from "@/data/published-engineers";

/** Public-safe fields only. Original filenames and approvals stay in Engineers/. */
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
  profileApprovalStatus?: "draft" | "approved" | "withdrawn";
  photoPublicationApproved?: boolean;
  profileDataApproved?: boolean;
  locationConfirmed?: boolean;
  languagesConfirmed?: boolean;
  photoConsentStatus?: "pending" | "approved" | "withdrawn";
  premium?: boolean;
  premiumApproved?: boolean;
  publicInitials?: string;
  initialsPublicationApproved?: boolean;
  technicalExperience?: string;
  technicalExperienceKo?: string;
  experienceVerified?: boolean;
  credentialsVerified: boolean;
  titleKo?: string;
  summary?: string;
  summaryKo?: string;
  individualRateApproved?: boolean;
  averageRating?: number;
  verifiedReviewCount?: number;
  completedAssignmentCount?: number;
  ratingLastUpdated?: string;
  ratingVerificationStatus?: "unverified" | "verified";
  assignmentCountVerified?: boolean;
  availability?: { label: string; verifiedUntil: string };
  rates: {
    hourly: number | null;
    halfDay: number | null;
    fullDay: number | null;
  };
}
/** Add only real profiles with documented publication consent. No production samples. */
export const engineers: readonly Engineer[] = publishedRecords as Engineer[];
export const featuredEngineerId = 'oit-188e7c63f710';
export const publishedEngineers = engineers.filter(
  (e) => e.publicationApproved && e.profileApprovalStatus === "approved" &&
    e.photoPublicationApproved && e.photoConsentStatus === "approved" &&
    e.profileDataApproved && e.locationConfirmed && e.languagesConfirmed &&
    !!e.photo && ["L1", "L2", "L3"].includes(e.level),
).sort((a,b)=>Number(b.id===featuredEngineerId)-Number(a.id===featuredEngineerId));
