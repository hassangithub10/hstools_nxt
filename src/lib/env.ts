import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.string().default("3000"),
  
  // Site Metadata
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SITE_NAME: z.string().default("HSTools - Free High-Speed Online Utilities"),

  // Database
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  DB_HOST: z.string().default("localhost"),
  DB_PORT: z.string().default("3306"),
  DB_USER: z.string().default("root"),
  DB_PASSWORD: z.string().default(""),
  DB_NAME: z.string().default("hstools"),

  // Redis / Queue
  REDIS_URL: z.string().default("redis://localhost:6379"),
  REDIS_HOST: z.string().default("localhost"),
  REDIS_PORT: z.string().default("6379"),
  REDIS_PASSWORD: z.string().optional().default(""),

  // Security Secrets
  ADMIN_JWT_SECRET: z.string().min(32, "ADMIN_JWT_SECRET must be at least 32 characters long for security"),
  TEMP_DOWNLOAD_SECRET: z.string().min(32, "TEMP_DOWNLOAD_SECRET must be at least 32 characters long for security"),

  // Storage
  STORAGE_TEMP_PATH: z.string().default("./storage/temp"),
  TEMP_FILE_TTL_MINUTES: z.string().transform((v) => parseInt(v, 10)).default("60"),

  // Public / Analytics / Ads (Optional or fallback)
  NEXT_PUBLIC_ADSENSE_CLIENT_ID: z.string().optional().default(""),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional().default(""),
  NEXT_PUBLIC_GSC_VERIFICATION_TOKEN: z.string().optional().default(""),
});

export type Env = z.infer<typeof envSchema>;

function validateEnv(): Env {
  // Try parsing process.env
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    console.error("❌ CRITICAL ENVIRONMENT CONFIGURATION ERROR:");
    console.error(result.error.format());
    
    // In production or critical startup, fail fast
    if (process.env.NODE_ENV === "production") {
      throw new Error("Invalid server environment configuration. Check logs for details.");
    }
  }

  return (result.success ? result.data : process.env) as Env;
}

export const env = validateEnv();
