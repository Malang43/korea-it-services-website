import type { PlatformContacts } from "./platform-ui";
import {WhatsAppIcon} from './emergency-support';
export const Linkedin = ({ size = 21 }: {
    size?: number;
}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="2" y="9" width="4" height="13" rx=".5"/>
    <circle cx="4" cy="4" r="2.2"/>
    <path d="M9 9h4v2c1-1.6 2.4-2.4 4.3-2.4 3.5 0 4.7 2.3 4.7 5.8V22h-4v-7c0-2-.5-3-2.1-3-1.9 0-2.9 1.1-2.9 3v7H9z"/>
  </svg>);
export const Facebook = ({ size = 21 }: {
    size?: number;
}) => (<svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 22v-9h3l.5-4H14V6.5c0-1.2.4-1.8 1.8-1.8H18V1.2C17.3 1.1 16.3 1 15 1c-3.1 0-5 1.8-5 5v3H7v4h3v9z"/>
  </svg>);
export function SocialLinks({ contacts }: {
    contacts: PlatformContacts;
}) { return <div className="ep-socials">{contacts.linkedinUrl && <a href={contacts.linkedinUrl} aria-label="Onsite IT Desk on LinkedIn"><Linkedin />LinkedIn</a>}{contacts.facebookUrl && <a href={contacts.facebookUrl} aria-label="Onsite IT Desk on Facebook"><Facebook />Facebook</a>}<a href="https://wa.me/821064920015" aria-label="Onsite IT Desk on WhatsApp"><WhatsAppIcon/>WhatsApp</a></div>; }
