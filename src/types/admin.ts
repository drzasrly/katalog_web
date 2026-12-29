/**
 * Future-ready TypeScript interfaces for Ardhi Studio Admin Dashboard (Stage 2).
 * Designed to pair with Supabase PostgreSQL + server-side Auth (never localStorage).
 */

export type AdminRole = "super_admin" | "editor" | "sales";

export type InquiryStatus =
  | "new"
  | "contacted"
  | "quoted"
  | "negotiating"
  | "won"
  | "archived";

export interface AdminUserProfile {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  createdAt: string;
}

export interface CustomerInquiryRecord {
  id: string;
  name: string;
  businessName: string;
  businessType: string;
  whatsapp: string;
  email?: string | null;
  interestedPackage: string;
  budgetRange: string;
  requirements: string;
  targetTimeline: string;
  status: InquiryStatus;
  internalNotes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CmsSiteSettings {
  id: string;
  brandName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  whatsappNumber: string | null;
  contactEmail: string | null;
  portfolioUrl: string | null;
  instagramHandle: string;
  updatedAt: string;
}
