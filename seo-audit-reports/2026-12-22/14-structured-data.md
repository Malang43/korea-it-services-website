# Structured data review

Audit: 22 December 2026. Public HTTP/search observations are evidence, not Google ranking or index-inclusion proof. Search location and underlying engine are undisclosed; query language is explicit. Verified findings, hypotheses, unavailable data, implemented work and outstanding work are separated below. Production accounts, data and configuration were not modified.

## Implemented

The shared page graph now uses the same reviewed title/description as HTML metadata, replacing inconsistent older route copy. Organization identifiers, Service country/provider, WebSite, WebPage, BreadcrumbList, Person/ProfilePage and existing Article/ImageObject structures are retained. No fake offers, reviews, ratings, employees or certifications were introduced. Pricing remains readable HTML; no ambiguous unconditional Offer was added.

## Validation scope

The local verification script parses JSON-LD on all 106 static language routes and checks required page/organization identity, service provider links, profile mainEntity, metadata consistency and absence of fabricated review nodes. This is functional JSON/relationship validation, not a claim of full Schema.org semantic or Google rich-result eligibility. Existing FAQ content remains visible without promising FAQ rich results. SameAs links use existing approved configuration; external profile access/identity checks are covered separately.

## Outstanding

After approval, test public URLs in Schema.org Validator and Google Rich Results Test. Save actual tool outputs; no external validator result is claimed without an artifact.
