/// <reference types="astro/client" />

declare module 'cloudflare:workers' {
  export const env: {
    DEMO_WEBHOOK_URL?: string;
    RESEND_API_KEY?: string;
    DEMO_TO_EMAIL?: string;
    DEMO_FROM_EMAIL?: string;
    /** Explicit local-only opt-in ("true") for dev/preview when no webhook/email is configured */
    DEMO_ALLOW_LOCAL_LOG?: string;
    [key: string]: unknown;
  };
}
