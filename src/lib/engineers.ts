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
export const engineers: readonly Engineer[] = [];
export const publishedEngineers = engineers.filter(
  (e) => e.publicationApproved && (!e.profileApprovalStatus || e.profileApprovalStatus === "approved"),
);
