"use client";

import dynamic from "next/dynamic";

// Keep SSR for forms and estimates, but load their client code only on routes
// that render them. A dynamic import in the shared Server Component cannot
// provide this client-side split (see the installed Next lazy-loading guide).
export const RequestForm = dynamic(() => import("../forms/request-form").then(module => module.RequestForm));
export const PricingPage = dynamic(() => import("./pricing").then(module => module.PricingPage));
export const PlatformEnquiryForm = dynamic(() => import("../forms/platform-enquiry-form").then(module => module.PlatformEnquiryForm));
