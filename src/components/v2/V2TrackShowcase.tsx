import { Bell, FileText, Mail } from 'lucide-react';

const ALERT_CURVE =
  'M 16 40 C 70 36, 120 44, 176 34 C 216 28, 240 84, 278 82 C 314 80, 336 42, 364 36';

export default function V2TrackShowcase() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* CARD A: SCHEDULED E-MAILS */}
      <article className="wb-card rounded-2xl p-6 space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-wb-accent">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Scheduled e-mails
          </span>
          <h3 className="text-xl font-bold text-wb-ink">
            Send weekly reports automatically
          </h3>
          <p className="text-sm leading-relaxed text-wb-ink-2">
            Refreshes your dashboard right before sending and emails a clean PDF to your team.
          </p>
        </div>

        <div className="rounded-xl border border-wb-line bg-wb-subtle/35 p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-wb-ink">Weekly Sales Review</span>
            <span className="font-semibold text-wb-accent">Every Mon · 09:00</span>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-wb-line bg-wb-surface px-3.5 py-2.5 font-semibold text-wb-ink">
            <FileText className="h-4 w-4 shrink-0 text-wb-accent" aria-hidden="true" />
            <span>weekly-sales-review.pdf</span>
          </div>
        </div>
      </article>

      {/* CARD B: CONDITIONAL ALERTS */}
      <article className="wb-card rounded-2xl p-6 space-y-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-wb-accent">
            <Bell className="h-4 w-4" aria-hidden="true" />
            Conditional alerts
          </span>
          <h3 className="text-xl font-bold text-wb-ink">
            Hear only when something changes
          </h3>
          <p className="text-sm leading-relaxed text-wb-ink-2">
            Stay quiet while numbers are on track. Get one email the moment a target is crossed.
          </p>
        </div>

        <div className="rounded-xl border border-wb-line bg-wb-subtle/30 p-4 space-y-3">
          <svg
            viewBox="0 0 380 108"
            className="w-full h-24 overflow-visible"
            role="img"
            aria-label="Smooth line dipping once below your target to send one alert"
          >
            <line
              x1="12"
              y1="66"
              x2="368"
              y2="66"
              stroke="var(--color-wb-warn)"
              strokeWidth="1.25"
              strokeDasharray="5 5"
              opacity="0.75"
            />
            <text
              x="364"
              y="60"
              textAnchor="end"
              fill="var(--color-wb-warn)"
              fontSize="10"
              fontWeight="600"
            >
              Your target
            </text>

            <path
              d={ALERT_CURVE}
              fill="none"
              stroke="var(--color-wb-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="wb-line-draw"
            />

            <circle cx="278" cy="82" r="9" fill="var(--color-wb-warn)" fillOpacity="0.22" />
            <circle cx="278" cy="82" r="4.5" fill="var(--color-wb-warn)" />
            <text
              x="278"
              y="102"
              textAnchor="middle"
              fill="var(--color-wb-warn)"
              fontSize="10"
              fontWeight="600"
            >
              Email sent
            </text>
          </svg>

          <div className="rounded-lg border border-wb-line bg-wb-surface px-3 py-2 text-xs font-medium text-wb-ink">
            “Let me know whenever monthly sales drop below target.”
          </div>
        </div>
      </article>
    </div>
  );
}
