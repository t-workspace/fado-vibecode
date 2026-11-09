import { env } from "@/lib/env";

export function GET() {
  return Response.redirect(`${env.OIDC_ISSUER}/authorize?client_id=${env.OIDC_CLIENT_ID}`);
}
