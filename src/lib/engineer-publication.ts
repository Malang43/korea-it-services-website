import type { Engineer } from "./engineers";

/** Private management record; never import records into client/server app code. */
export interface PrivateEngineerRecord {
  id: string;
  originalFilename: string;
  displayName: string;
  title: { en: string | null; ko: string | null };
  description: { en: string | null; ko: string | null };
  level: "L1" | "L2" | "L3" | null;
  region: string | null;
  services: string[];
  skills: string[];
  languages: string[];
  premium: boolean;
  premiumApproved: boolean;
  individualHourlyRate: number | null;
  individualRateApproved: boolean;
  qualifications: string[];
  credentialsVerified: boolean;
  experience: { en: string | null; ko: string | null };
  yearsExperience: number | null;
  experienceVerified: boolean;
  averageRating: number | null;
  verifiedReviewCount: number | null;
  completedOrderCount: number | null;
  ratingUpdatedAt: string | null;
  ratingVerificationStatus: "unverified" | "verified";
  completedOrdersVerified: boolean;
  photoConsentStatus: "pending" | "approved" | "withdrawn";
  profileDataApproved: boolean;
  levelConfirmed: boolean;
  premiumStatusConfirmed: boolean;
  locationConfirmed: boolean;
  languagesConfirmed: boolean;
  publicationStatus: "draft" | "approved" | "withdrawn";
}

export function publicationIssues(r: PrivateEngineerRecord): string[] {
  const issues: string[] = [];
  if (!/^oit-[a-f0-9]{12}$/.test(r.id)) issues.push("invalid internal identifier");
  if (!r.originalFilename || /[/\\]/.test(r.originalFilename) ||
      r.displayName !== r.originalFilename.replace(/\.[^.]+$/, "")) issues.push("display name must exactly match the photograph filename");
  if (r.photoConsentStatus !== "approved") issues.push("photograph consent");
  if (r.publicationStatus !== "approved") issues.push("profile publication approval");
  if (!r.profileDataApproved) issues.push("technical profile approval");
  if (!r.levelConfirmed || !r.level || !["L1", "L2", "L3"].includes(r.level)) issues.push("engineer classification confirmation");
  if (!r.region?.trim() || !r.locationConfirmed) issues.push("confirmed service location");
  if (!r.languages.length || !r.languagesConfirmed) issues.push("confirmed working languages");
  if (!r.title.en?.trim() || !r.title.ko?.trim() || !r.description.en?.trim() || !r.description.ko?.trim()) issues.push("bilingual title and description");
  if (!r.skills.length || !r.services.length) issues.push("technical skills and service scope");
  if (r.premium && !r.premiumApproved) issues.push("premium classification approval");
  if (!r.premiumStatusConfirmed) issues.push("premium status confirmation");
  if (r.individualRateApproved && (r.individualHourlyRate === null || !Number.isFinite(r.individualHourlyRate) || r.individualHourlyRate < 0)) issues.push("valid approved individual rate");
  if (r.ratingVerificationStatus === "verified" &&
      (r.averageRating === null || !Number.isFinite(r.averageRating) || r.averageRating < 1 || r.averageRating > 5 ||
       !Number.isInteger(r.verifiedReviewCount) || (r.verifiedReviewCount || 0) < 1 ||
       !r.ratingUpdatedAt || !Number.isFinite(Date.parse(r.ratingUpdatedAt)))) issues.push("verified rating evidence");
  if (r.completedOrdersVerified && (!Number.isInteger(r.completedOrderCount) || (r.completedOrderCount ?? -1) < 0)) issues.push("verified completed-order count");
  return issues;
}

export function publishEngineer(r: PrivateEngineerRecord): Engineer | null {
  if (publicationIssues(r).length) return null;
  return {
    id: r.id, displayName: r.displayName,
    photo: `/images/engineers/${r.id}-640.webp`,
    title: r.title.en!, titleKo: r.title.ko!, summary: r.description.en!, summaryKo: r.description.ko!,
    level: r.level!, services: [...r.services], skills: [...r.skills],
    languages: [...r.languages], regions: [r.region!],
    publicationApproved: true, profileApprovalStatus: "approved", profileDataApproved: true,
    photoPublicationApproved: true, photoConsentStatus: "approved", locationConfirmed: true, languagesConfirmed: true,
    premium: r.premium, premiumApproved: r.premiumApproved,
    certifications: r.credentialsVerified ? [...r.qualifications] : [], credentialsVerified: r.credentialsVerified,
    yearsExperience: r.experienceVerified && r.yearsExperience !== null ? r.yearsExperience : 0,
    experienceVerified: r.experienceVerified,
    ...(r.experienceVerified && r.experience.en ? {technicalExperience:r.experience.en,technicalExperienceKo:r.experience.ko||undefined}:{}),
    rates: {hourly:r.individualRateApproved?r.individualHourlyRate:null,halfDay:null,fullDay:null},
    individualRateApproved:r.individualRateApproved,
    ...(r.ratingVerificationStatus === "verified" ? {averageRating:r.averageRating!,verifiedReviewCount:r.verifiedReviewCount!,ratingLastUpdated:r.ratingUpdatedAt!,ratingVerificationStatus:"verified" as const}:{}),
    ...(r.completedOrdersVerified ? {completedAssignmentCount:r.completedOrderCount!,assignmentCountVerified:true}:{}),
  };
}
