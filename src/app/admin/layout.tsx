import type { ReactNode } from 'react';
import {SiteDocument} from '@/components/layout/site-document';
import '../english-font.css';
import '../korean-font.css';
import '../globals.css';
export default function AdminLayout({children}:{children:ReactNode}){return <SiteDocument locale="en" fontClass="font-english">{children}</SiteDocument>;}
