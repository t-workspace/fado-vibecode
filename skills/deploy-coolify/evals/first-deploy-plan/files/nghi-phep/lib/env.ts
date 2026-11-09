import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().url(),
  OIDC_ISSUER: z.string().url(),
  OIDC_CLIENT_ID: z.string().min(1),
  OIDC_CLIENT_SECRET: z.string().min(1),
  OIDC_REDIRECT_URI: z.string().url(),
  OIDC_POST_LOGOUT_REDIRECT_URI: z.string().url(),
  SESSION_SECRET: z.string().min(32),
  ADMIN_EMAILS: z.string().default(""),
});

export const env = schema.parse(process.env);
