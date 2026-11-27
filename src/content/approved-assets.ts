/** Original assets explicitly authorized by the owner during Stage 9.
 * Public paths are local. Environment overrides remain available for replacements.
 * QR/PDF publication requires separate approval of their business content.
 */
export const approvedAssets = {
  logo: "/images/brand/approved-logo.png",
  favicon: "/icons/favicon.svg",
  faviconIco: "/icons/favicon.ico",
  appleIcon: "/icons/apple-touch-icon.png",
  photos: {
    cabling: "/images/projects/patch-panel-closeout.webp",
    switch: "/images/projects/switch-stack-closeout.webp",
    equipment: "/images/projects/network-equipment-inventory.webp",
    servers: "/images/projects/retired-rack-servers.webp",
    rack: "/images/projects/server-before-removal.webp",
    staging: "/images/projects/staged-power-stack-parts.webp",
    units: "/images/projects/catalyst-9300-units.webp",
    ups: "/images/projects/ups-network-card.webp",
    rear: "/images/projects/catalyst-3650-rear.webp",
    founder: "/images/team/approved-founder.webp",
  },
} as const;
