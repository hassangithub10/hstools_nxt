import { mysqlTable, varchar, text, int, boolean, timestamp, json, index } from "drizzle-orm/mysql-core";

// 1. Static & Dynamic Custom Pages (About, Terms, Privacy, DMCA, Disclaimer, Custom Landing Pages)
export const pages = mysqlTable("pages", {
  id: varchar("id", { length: 36 }).primaryKey(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  pageType: varchar("page_type", { length: 50 }).default("static").notNull(), // 'static' | 'legal' | 'custom' | 'landing'
  
  // SEO & Meta Fields
  metaTitle: varchar("meta_title", { length: 255 }),
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords"),
  canonicalUrl: varchar("canonical_url", { length: 255 }),
  robotsIndex: boolean("robots_index").default(true).notNull(),
  robotsFollow: boolean("robots_follow").default(true).notNull(),
  ogImage: varchar("og_image", { length: 255 }),
  
  // AEO & GEO Structured Entities
  aeoShortAnswer: text("aeo_short_answer"),
  geoTargetCountry: varchar("geo_target_country", { length: 10 }).default("GLOBAL"), // e.g. 'US', 'GB', 'GLOBAL'
  geoTargetRegion: varchar("geo_target_region", { length: 100 }),
  schemaOrgJson: json("schema_org_json"),
  faqData: json("faq_data"),
  
  // Sitemap & Indexing
  includeInSitemap: boolean("include_in_sitemap").default(true).notNull(),
  sitemapPriority: varchar("sitemap_priority", { length: 10 }).default("0.8"), // 0.1 to 1.0
  sitemapChangefreq: varchar("sitemap_changefreq", { length: 20 }).default("monthly"),
  
  status: varchar("status", { length: 30 }).default("published").notNull(), // 'draft' | 'published'
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 2. Categories
export const categories = mysqlTable("categories", {
  id: varchar("id", { length: 36 }).primaryKey(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 150 }).notNull(),
  description: text("description"),
  icon: varchar("icon", { length: 50 }).default("Wrench"),
  
  // SEO & Meta Fields
  metaTitle: varchar("meta_title", { length: 255 }),
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords"),
  canonicalUrl: varchar("canonical_url", { length: 255 }),
  robotsIndex: boolean("robots_index").default(true).notNull(),
  robotsFollow: boolean("robots_follow").default(true).notNull(),
  ogImage: varchar("og_image", { length: 255 }),

  // AEO & GEO
  aeoShortAnswer: text("aeo_short_answer"),
  geoTargetCountry: varchar("geo_target_country", { length: 10 }).default("GLOBAL"),
  schemaOrgJson: json("schema_org_json"),
  faqData: json("faq_data"),

  // Sitemap & Indexing
  includeInSitemap: boolean("include_in_sitemap").default(true).notNull(),
  sitemapPriority: varchar("sitemap_priority", { length: 10 }).default("0.9"),
  sitemapChangefreq: varchar("sitemap_changefreq", { length: 20 }).default("weekly"),

  // Limits & Defaults
  defaultMaxUploadSizeBytes: int("default_max_upload_size_bytes").default(25 * 1024 * 1024),
  defaultRateLimitPerMin: int("default_rate_limit_per_min").default(30),
  sortOrder: int("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 3. Subcategories
export const subcategories = mysqlTable("subcategories", {
  id: varchar("id", { length: 36 }).primaryKey(),
  categoryId: varchar("category_id", { length: 36 }).notNull(),
  slug: varchar("slug", { length: 120 }).notNull(),
  name: varchar("name", { length: 150 }).notNull(),
  description: text("description"),
  
  // SEO & Meta Fields
  metaTitle: varchar("meta_title", { length: 255 }),
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords"),
  canonicalUrl: varchar("canonical_url", { length: 255 }),
  robotsIndex: boolean("robots_index").default(true).notNull(),
  robotsFollow: boolean("robots_follow").default(true).notNull(),
  ogImage: varchar("og_image", { length: 255 }),

  // AEO & GEO
  aeoShortAnswer: text("aeo_short_answer"),
  geoTargetCountry: varchar("geo_target_country", { length: 10 }).default("GLOBAL"),
  schemaOrgJson: json("schema_org_json"),
  faqData: json("faq_data"),

  // Sitemap & Indexing
  includeInSitemap: boolean("include_in_sitemap").default(true).notNull(),
  sitemapPriority: varchar("sitemap_priority", { length: 10 }).default("0.8"),
  sitemapChangefreq: varchar("sitemap_changefreq", { length: 20 }).default("weekly"),

  sortOrder: int("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 4. Tools & Conversion Pairs Catalog
export const tools = mysqlTable("tools", {
  id: varchar("id", { length: 36 }).primaryKey(),
  categoryId: varchar("category_id", { length: 36 }).notNull(),
  subcategoryId: varchar("subcategory_id", { length: 36 }),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 150 }).notNull(),
  tagline: varchar("tagline", { length: 255 }),
  description: text("description"),
  icon: varchar("icon", { length: 50 }).default("Wrench"),
  
  // Status: active = live, planned = upcoming roadmap
  status: varchar("status", { length: 30 }).default("planned").notNull(),
  
  // Limits
  maxUploadSizeBytesOverride: int("max_upload_size_bytes_override"),
  rateLimitPerMinOverride: int("rate_limit_per_min_override"),
  allowedMimeTypes: json("allowed_mime_types"),
  
  // SEO & Meta Fields
  metaTitle: varchar("meta_title", { length: 255 }),
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords"),
  canonicalUrl: varchar("canonical_url", { length: 255 }),
  robotsIndex: boolean("robots_index").default(true).notNull(), // False automatically for planned tools
  robotsFollow: boolean("robots_follow").default(true).notNull(),
  ogImage: varchar("og_image", { length: 255 }),
  
  // AEO (Answer Engine Optimization) & GEO
  aeoDirectAnswer: text("aeo_direct_answer"), // Direct answer snippet optimized for AI Overviews / Perplexity / GPT
  aeoSummaryPoints: json("aeo_summary_points"), // Bulleted points for quick extraction
  geoTargetCountry: varchar("geo_target_country", { length: 10 }).default("GLOBAL"),
  geoTargetRegion: varchar("geo_target_region", { length: 100 }),
  faqData: json("faq_data"), // Array of { question, answer }
  howToSteps: json("how_to_steps"), // Array of { step, detail }
  schemaType: varchar("schema_type", { length: 50 }).default("SoftwareApplication"),
  schemaOrgCustomJson: json("schema_org_custom_json"),

  // Sitemap & Indexing Control
  includeInSitemap: boolean("include_in_sitemap").default(true).notNull(),
  sitemapPriority: varchar("sitemap_priority", { length: 10 }).default("0.9"),
  sitemapChangefreq: varchar("sitemap_changefreq", { length: 20 }).default("weekly"),
  
  // Analytics & Metrics
  viewCount: int("view_count").default(0),
  usageCount: int("usage_count").default(0),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 5. Blog Posts & Technical Articles
export const blogPosts = mysqlTable("blog_posts", {
  id: varchar("id", { length: 36 }).primaryKey(),
  slug: varchar("slug", { length: 150 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  summary: text("summary"),
  content: text("content").notNull(),
  coverImage: varchar("cover_image", { length: 255 }),
  author: varchar("author", { length: 100 }).default("HSTools Editorial Team"),
  tags: json("tags"),
  
  // SEO & Meta Fields
  metaTitle: varchar("meta_title", { length: 255 }),
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords"),
  canonicalUrl: varchar("canonical_url", { length: 255 }),
  robotsIndex: boolean("robots_index").default(true).notNull(),
  robotsFollow: boolean("robots_follow").default(true).notNull(),
  ogImage: varchar("og_image", { length: 255 }),

  // AEO & GEO
  aeoDirectAnswer: text("aeo_direct_answer"),
  geoTargetCountry: varchar("geo_target_country", { length: 10 }).default("GLOBAL"),
  schemaOrgJson: json("schema_org_json"),
  faqData: json("faq_data"),

  // Sitemap & Indexing Control
  includeInSitemap: boolean("include_in_sitemap").default(true).notNull(),
  sitemapPriority: varchar("sitemap_priority", { length: 10 }).default("0.7"),
  sitemapChangefreq: varchar("sitemap_changefreq", { length: 20 }).default("weekly"),

  status: varchar("status", { length: 30 }).default("draft"), // 'draft' | 'published'
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 6. Global SEO, GA4, GSC, AdSense, AEO & GEO Master Settings
export const siteSettings = mysqlTable("site_settings", {
  id: varchar("id", { length: 36 }).primaryKey(),
  key: varchar("key", { length: 100 }).notNull().unique(), // 'seo_global', 'ga4_config', 'gsc_config', 'adsense_config', 'geo_config', 'robots_txt', 'sitemap_config'
  value: json("value").notNull(),
  description: varchar("description", { length: 255 }),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 7. Custom Redirects (301 / 302 SEO Redirect Manager)
export const redirects = mysqlTable("redirects", {
  id: varchar("id", { length: 36 }).primaryKey(),
  sourcePath: varchar("source_path", { length: 191 }).notNull().unique(),
  destinationUrl: text("destination_url").notNull(),
  statusCode: int("status_code").default(301).notNull(), // 301 Permanent | 302 Temporary
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 8. Admin Users
export const adminUsers = mysqlTable("admin_users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  email: varchar("email", { length: 191 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).default("editor").notNull(),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 9. Processing Logs (Anonymized)
export const processingLogs = mysqlTable("processing_logs", {
  id: varchar("id", { length: 36 }).primaryKey(),
  toolSlug: varchar("tool_slug", { length: 120 }).notNull(),
  correlationId: varchar("correlation_id", { length: 64 }).notNull(),
  status: varchar("status", { length: 30 }).notNull(),
  durationMs: int("duration_ms").notNull(),
  fileSizeBytes: int("file_size_bytes"),
  errorMessageRedacted: text("error_message_redacted"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 10. CRM Client Inquiries & Solar Sizing Lead Submissions
export const crmInquiries = mysqlTable("crm_inquiries", {
  id: varchar("id", { length: 36 }).primaryKey(),
  inquiryCode: varchar("inquiry_code", { length: 50 }).notNull().unique(), // e.g. 'BK-575163'
  clientName: varchar("client_name", { length: 150 }).notNull(),
  email: varchar("email", { length: 191 }),
  phone: varchar("phone", { length: 50 }),
  toolRequested: varchar("tool_requested", { length: 150 }).notNull(),
  inquiryType: varchar("inquiry_type", { length: 80 }).default("General Inquiry").notNull(), // 'Solar Sizing' | 'PDF Utility' | 'Image Tool' | 'Converter'
  systemParams: json("system_params"), // Captured payload (e.g., solar kW, battery kWh, image format)
  notes: text("notes"),
  status: varchar("status", { length: 30 }).default("New").notNull(), // 'New' | 'In Review' | 'Processed' | 'Archived'
  ipAddressAnonymized: varchar("ip_address_anonymized", { length: 64 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 11. Navigation Menus Builder (Header & Quick Links)
export const navigationMenus = mysqlTable("navigation_menus", {
  id: varchar("id", { length: 36 }).primaryKey(),
  menuLocation: varchar("menu_location", { length: 50 }).default("header").notNull(), // 'header' | 'footer_services' | 'footer_sitemap'
  title: varchar("title", { length: 150 }).notNull(),
  href: varchar("href", { length: 255 }).notNull(),
  parentId: varchar("parent_id", { length: 36 }),
  sortOrder: int("sort_order").default(0).notNull(),
  openInNewTab: boolean("open_in_new_tab").default(false).notNull(),
  subItemCount: int("sub_item_count").default(0),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 12. Footer Configuration & Trust Accreditations
export const footerSettings = mysqlTable("footer_settings", {
  id: varchar("id", { length: 36 }).primaryKey(),
  brandLogoPath: varchar("brand_logo_path", { length: 255 }).default("/img/logo-footer.png"),
  brandTagline: text("brand_tagline"),
  socialLinks: json("social_links"), // Array of { id, name, url, iconSvgPath, openInNewTab }
  trustBadges: json("trust_badges"), // Array of { id, name, iconSvgPath, certCode }
  customerSupportRows: json("customer_support_rows"), // Array of { id, value, label, action, openInNewTab }
  copyrightText: varchar("copyright_text", { length: 255 }).default("© 2026 HSTools Can LTD. All Rights Reserved."),
  developerAttributionText: varchar("developer_attribution_text", { length: 255 }).default("Design & Developed by"),
  developerAttributionUrl: varchar("developer_attribution_url", { length: 255 }).default("https://hstools.com"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

// 13. System Audit Snapshot History
export const auditSnapshots = mysqlTable("audit_snapshots", {
  id: varchar("id", { length: 36 }).primaryKey(),
  targetUrl: varchar("target_url", { length: 255 }).notNull(),
  overallScore: int("overall_score").notNull(),
  grade: varchar("grade", { length: 10 }).notNull(),
  seoScore: int("seo_score").notNull(),
  geoScore: int("geo_score").notNull(),
  aeoScore: int("aeo_score").notNull(),
  schemaScore: int("schema_score").notNull(),
  contentQualityScore: int("content_quality_score").notNull(),
  findingsCatalog: json("findings_catalog"),
  pagesAuditedCount: int("pages_audited_count").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

