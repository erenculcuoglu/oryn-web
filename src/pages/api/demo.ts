import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { SITE } from '@/data/site';

export const prerender = false;

interface DemoPayload {
  name: string;
  email: string;
  company: string;
  role: string;
  question: string;
  website: string;
}

interface DemoSubmissionRecord {
  referenceId: string;
  submittedAt: string;
  name: string;
  email: string;
  company: string;
  role: string;
  question: string | null;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function readEnvString(key: keyof typeof env): string | undefined {
  const val = env?.[key];
  if (typeof val === 'string' && val.trim().length > 0) {
    return val.trim();
  }
  return undefined;
}

function getConfiguredChannels(): {
  webhookUrl?: string;
  resendApiKey?: string;
  demoToEmail?: string;
  demoFromEmail: string;
  allowLocalLog: boolean;
} {
  return {
    webhookUrl: readEnvString('DEMO_WEBHOOK_URL'),
    resendApiKey: readEnvString('RESEND_API_KEY'),
    demoToEmail: readEnvString('DEMO_TO_EMAIL'),
    demoFromEmail: readEnvString('DEMO_FROM_EMAIL') ?? `Oryn Demo <noreply@oryn.ai>`,
    allowLocalLog: readEnvString('DEMO_ALLOW_LOCAL_LOG') === 'true',
  };
}

async function parseBody(request: Request): Promise<DemoPayload> {
  const contentType = request.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    const raw = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    return {
      name: sanitize(raw.name, 120),
      email: sanitize(raw.email, 160),
      company: sanitize(raw.company, 120),
      role: sanitize(raw.role, 40) || 'general',
      question: sanitize(raw.question, 400),
      website: sanitize(raw.website, 120),
    };
  }

  const formData = await request.formData();
  return {
    name: sanitize(formData.get('name'), 120),
    email: sanitize(formData.get('email'), 160),
    company: sanitize(formData.get('company'), 120),
    role: sanitize(formData.get('role'), 40) || 'general',
    question: sanitize(formData.get('question'), 400),
    website: sanitize(formData.get('website'), 120),
  };
}

async function deliverToWebhook(url: string, submission: DemoSubmissionRecord): Promise<void> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(submission),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    throw new Error(`Webhook responded with HTTP ${res.status}`);
  }
}

async function deliverViaResend(
  apiKey: string,
  from: string,
  to: string,
  submission: DemoSubmissionRecord
): Promise<void> {
  const lines = [
    `Reference: ${submission.referenceId}`,
    `Submitted: ${submission.submittedAt}`,
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Company: ${submission.company}`,
    `Focus: ${submission.role}`,
    `Question: ${submission.question ?? '(not provided)'}`,
  ];

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: submission.email,
      subject: `Oryn Demo Request — ${submission.company} (${submission.name})`,
      text: lines.join('\n'),
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    throw new Error(`Resend API responded with HTTP ${res.status}`);
  }
}

/**
 * Non-sensitive readiness endpoint so pre-launch checks can verify that
 * at least one real delivery destination (webhook or email) is configured.
 */
export const GET: APIRoute = () => {
  const cfg = getConfiguredChannels();
  const channels: string[] = [];
  if (cfg.webhookUrl) channels.push('webhook');
  if (cfg.resendApiKey && cfg.demoToEmail) channels.push('resend');

  return new Response(
    JSON.stringify({
      ready: channels.length > 0,
      channels,
      localLogOptIn: cfg.allowLocalLog,
    }),
    {
      status: channels.length > 0 ? 200 : 503,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    }
  );
};

export const POST: APIRoute = async ({ request }) => {
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');

  let payload: DemoPayload;
  try {
    payload = await parseBody(request);
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid request payload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Honeypot trap: silently succeed so bots receive no signal
  if (payload.website) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!payload.name || !payload.email || !EMAIL_RE.test(payload.email) || !payload.company) {
    const errorMessage = 'Please provide your full name, a valid work email, and your company.';
    if (wantsJson) {
      return new Response(JSON.stringify({ ok: false, error: errorMessage }), {
        status: 422,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(errorMessage, { status: 422 });
  }

  const submission: DemoSubmissionRecord = {
    referenceId: `oryn_${crypto.randomUUID().slice(0, 8)}`,
    submittedAt: new Date().toISOString(),
    name: payload.name,
    email: payload.email,
    company: payload.company,
    role: payload.role,
    question: payload.question || null,
  };

  const cfg = getConfiguredChannels();
  const hasWebhook = Boolean(cfg.webhookUrl);
  const hasResend = Boolean(cfg.resendApiKey && cfg.demoToEmail);

  // Fail closed when no real destination is configured (unless explicit local-only opt-in)
  if (!hasWebhook && !hasResend) {
    if (cfg.allowLocalLog) {
      console.warn(
        '[Oryn Demo Request · LOCAL LOG ONLY — set DEMO_WEBHOOK_URL or RESEND_API_KEY + DEMO_TO_EMAIL before production launch]',
        JSON.stringify(submission)
      );
    } else {
      console.error(
        '[Oryn Demo Request · UNCONFIGURED] Rejected submission because neither DEMO_WEBHOOK_URL nor RESEND_API_KEY + DEMO_TO_EMAIL is configured.'
      );
      const unavailableMessage = `Demo routing is not connected yet. Please send your request directly to ${SITE.contactEmail}.`;
      if (wantsJson) {
        return new Response(
          JSON.stringify({
            ok: false,
            code: 'DELIVERY_UNCONFIGURED',
            error: unavailableMessage,
          }),
          {
            status: 503,
            headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
          }
        );
      }
      return new Response(unavailableMessage, { status: 503 });
    }
  }

  // Deliver to every configured destination; only report success after real confirmation
  const deliveredChannels: string[] = [];
  const deliveryErrors: string[] = [];

  if (cfg.webhookUrl) {
    try {
      await deliverToWebhook(cfg.webhookUrl, submission);
      deliveredChannels.push('webhook');
    } catch (err) {
      console.error('[Oryn Demo Webhook Failed]', err);
      deliveryErrors.push('webhook');
    }
  }

  if (cfg.resendApiKey && cfg.demoToEmail) {
    try {
      await deliverViaResend(cfg.resendApiKey, cfg.demoFromEmail, cfg.demoToEmail, submission);
      deliveredChannels.push('resend');
    } catch (err) {
      console.error('[Oryn Demo Email Failed]', err);
      deliveryErrors.push('resend');
    }
  }

  // If real channels were configured and ALL of them failed, fail loudly (never fake success)
  if ((hasWebhook || hasResend) && deliveredChannels.length === 0) {
    const failedMessage = `We could not deliver your request right now. Please try again or email ${SITE.contactEmail} directly.`;
    if (wantsJson) {
      return new Response(
        JSON.stringify({
          ok: false,
          code: 'DELIVERY_FAILED',
          error: failedMessage,
          failedChannels: deliveryErrors,
        }),
        {
          status: 502,
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
        }
      );
    }
    return new Response(failedMessage, { status: 502 });
  }

  if (wantsJson) {
    return new Response(
      JSON.stringify({
        ok: true,
        referenceId: submission.referenceId,
        deliveredVia: deliveredChannels.length > 0 ? deliveredChannels : ['local-log'],
        message: 'Demo request recorded.',
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      }
    );
  }

  // Progressive enhancement fallback when submitted without JS
  return new Response(null, {
    status: 303,
    headers: { Location: `/demo?submitted=1&ref=${encodeURIComponent(submission.referenceId)}` },
  });
};
