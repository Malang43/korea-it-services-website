import { siteConfig } from "@/lib/site-config";
import type { Photo } from "@/components/ui/reference-ui";
export const projectMedia = {
  cabling: { id:"cabling", label:"Patch panels and cabling", caption:"Patch panels re-dressed, with cables labelled at both ends", src:siteConfig.photos.cabling },
  switch: { id:"switch", label:"Switch stack close-out", caption:"Stack, power and uplinks cabled; sensitive site labels require redaction", src:siteConfig.photos.switch },
  equipment: { id:"equipment", label:"Network equipment inventory", caption:"Network devices removed and stacked for the serial check", src:siteConfig.photos.equipment },
  servers: { id:"servers", label:"Retired rack servers", caption:"Rack servers out of the racks, ready for inventory", src:siteConfig.photos.servers },
  rack: { id:"rack", label:"Server before removal", caption:"Server in the customer rack before removal", src:siteConfig.photos.rack },
  staging: { id:"staging", label:"Staged installation parts", caption:"Power supplies and stack cables staged before the change window", src:siteConfig.photos.staging },
  units: { id:"units", label:"Switches ready to rack", caption:"Three Catalyst 9300 units ready to rack", src:siteConfig.photos.units },
  ups: { id:"ups", label:"UPS network management", caption:"UPS network management card connected, with the link light checked", src:siteConfig.photos.ups },
  rear: { id:"rear", label:"Network stack rear cabling", caption:"Rear of the three-unit Catalyst 3650 stack, with sensitive labels redacted", src:siteConfig.photos.rear },
  founder: { id:"founder", label:"Founder portrait", caption:"Approved founder portrait pending", ratio:"portrait", src:siteConfig.photos.founder },
} satisfies Record<string, Photo>;
