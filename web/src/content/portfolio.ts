// Add ONLY genuine, client-approved projects here. Leave empty rather than inventing examples.
export type PortfolioItem = { title: string; category: string; summary: string; url?: string; image?: string; imageAlt?: string };
export const PORTFOLIO: PortfolioItem[] = [];

// Case studies require verifiable data from the client's own accounts and written permission to publish.
export type CaseStudy = { slug: string; title: string; client: string; country: string; service: string; challenge: string; work: string; outcome: string; permission: true };
export const CASE_STUDIES: CaseStudy[] = [];
