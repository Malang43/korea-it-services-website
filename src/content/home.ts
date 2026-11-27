import { siteConfig } from "@/lib/site-config";
export const services = [
  { title: "Field Deployment & Smart Hands", description: "Rack and stack, network equipment changes, structured cabling and device installations. On-site support that keeps your remote technical team informed.", points: ["Planned and urgent site visits", "Clearly scoped project quotes", "Support for vendor-led deployments"], href: "/field-services/", link: "Scope and response times" },
  { title: "Data-Centre & GPU Deployment", description: "Practical support for multi-rack installations: equipment mounting, transceivers, fibre connections and coordinated installation work with English-language reporting.", points: ["Resources matched to the build", "Installation progress reporting", "Project scope agreed in advance"], href: "/gpu-data-center-deployment/", link: "Scope and how a build runs" },
  { title: "Korea IT Desk", description: "Local IT support for international companies with a Korean office: employee onboarding, office networks and communication with local technology suppliers.", points: ["Support shaped around your office", "On-site and remote coordination", "Local supplier communication"], href: "/korea-it-desk/", link: "See the plans" },
  { title: "Decommissioning & ITAD", description: "Plan the retirement of servers, racks and network equipment, from equipment removal and serial-number records to agreed data-handling and disposal requirements.", points: ["Documented equipment inventory", "Data-handling scope agreed first", "A quote for the complete job"], href: "/decommissioning/", link: "Scope and how it is priced" },
] as const;

export const benefits = [
  { title: "Clear project terms", text: "Agree the scope, site requirements and commercial terms before work begins. Business registration and invoicing details are pending confirmation." },
  { title: "English first, Korean on site", text: "Connect your remote technical team with local site requirements. Keep the work order, progress updates and handover clear for everyone involved." },
  { title: "A team sized to the job", text: "Define the people and skills needed for a single site visit or a larger rollout. Team availability and coverage are confirmed for each request." },
  { title: "Proof with every job", text: "Make photographs, equipment records and practical handover notes part of the agreed scope, so your remote team can review the completed work." },
] as const;

export const steps = [
  { title: "Send the task", text: "Use the quote page to share the location, access window and the outcome your team needs." },
  { title: "Confirm scope & schedule", text: "Confirm the scope, travel, schedule and reporting requirements before the work is booked." },
  { title: "We deploy", text: "Coordinate the agreed site visit with your local contact and remote technical team." },
  { title: "Close-out & handover", text: "Review the agreed photographs, equipment records and completion notes with your team." },
] as const;

export const photos = [
  { key: "cabling", label: "Patch-panel close-out", caption: "Patch-panel photograph — approved project asset pending.", alt: "Patch panels and labeled network cabling after installation", env: siteConfig.photos.cabling },
  { key: "switch", label: "Switch installation", caption: "Switch-installation photograph — approved project asset pending.", alt: "Installed network switches and connected cables", env: siteConfig.photos.switch },
  { key: "equipment", label: "Equipment inventory", caption: "Equipment-inventory photograph — approved project asset pending.", alt: "Retired network equipment prepared for an inventory check", env: siteConfig.photos.equipment },
] as const;
