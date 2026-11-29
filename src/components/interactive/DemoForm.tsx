import { useEffect, useId, useRef, useState, type SyntheticEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE } from '@/data/site';

interface DemoFormProps {
  compact?: boolean;
  defaultQuestion?: string;
  headingId?: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  company?: string;
}

const ROLE_OPTIONS = [
  { value: 'sales', label: 'Sales leadership' },
  { value: 'finance', label: 'Finance & FP&A' },
  { value: 'operations', label: 'Operations' },
  { value: 'it-data', label: 'IT / Data lead' },
] as const;

function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function DemoForm({
  compact = false,
  defaultQuestion = '',
  headingId,
}: DemoFormProps) {
  const idPrefix = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState<string>('sales');
  const [question, setQuestion] = useState(defaultQuestion);
  const [website, setWebsite] = useState(''); // Honeypot

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    question: string;
    referenceId?: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get('question');
    if (q && !defaultQuestion) {
      setQuestion(q.slice(0, 400));
    }
    if (params.get('submitted') === '1') {
      setSubmittedPayload({
        name: 'there',
        email: '',
        question: '',
        referenceId: params.get('ref') || undefined,
      });
    }
  }, [defaultQuestion]);

  const computeErrors = (vals: {
    name: string;
    email: string;
    company: string;
  }): FieldErrors => {
    const next: FieldErrors = {};
    if (!vals.name.trim()) {
      next.name = 'Enter your full name.';
    }
    if (!vals.email.trim()) {
      next.email = 'Enter your work email address.';
    } else if (!validateEmail(vals.email)) {
      next.email = 'Enter a valid email address (for example, alex@company.com).';
    }
    if (!vals.company.trim()) {
      next.company = 'Enter your company name.';
    }
    return next;
  };

  const handleBlur = (field: keyof FieldErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const next = computeErrors({ name, email, company });
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };

  const handleFieldChange = (field: keyof FieldErrors, value: string) => {
    if (field === 'name') setName(value);
    if (field === 'email') setEmail(value);
    if (field === 'company') setCompany(value);

    // Clear existing errors on input once resolved without nagging while typing
    if (errors[field]) {
      const next = computeErrors({
        name: field === 'name' ? value : name,
        email: field === 'email' ? value : email,
        company: field === 'company' ? value : company,
      });
      if (!next[field]) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
    }
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const nextErrors = computeErrors({ name, email, company });
    setErrors(nextErrors);
    setTouched({ name: true, email: true, company: true });

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.company) companyRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          role: compact ? 'general' : role,
          question: question.trim(),
          website,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; error?: string; referenceId?: string }
        | null;

      if (!res.ok || !data?.ok) {
        throw new Error(
          data?.error ||
            `Could not submit your request right now. Please try again or email ${SITE.contactEmail}.`
        );
      }

      setSubmittedPayload({
        name: name.trim(),
        email: email.trim(),
        question: question.trim(),
        referenceId: data.referenceId,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : `Could not submit your request right now. Please email ${SITE.contactEmail}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedPayload) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-300 bg-emerald-50/70 p-6 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-emerald-900">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <h3 className="text-lg font-bold">Demo request recorded</h3>
          </div>
          {submittedPayload.referenceId && (
            <span className="rounded bg-white/90 px-2 py-0.5 font-mono text-[11px] text-emerald-900 border border-emerald-200">
              Ref: {submittedPayload.referenceId}
            </span>
          )}
        </div>
        <p className="text-sm text-emerald-950/90 leading-relaxed">
          Thank you{submittedPayload.name !== 'there' ? `, ${submittedPayload.name}` : ''}. Your
          request has been forwarded to our team
          {submittedPayload.email ? (
            <>
              {' '}
              and we’ll follow up at <span className="font-mono">{submittedPayload.email}</span>
            </>
          ) : null}{' '}
          within one business day.
        </p>
        {submittedPayload.question && (
          <div className="rounded-xl border border-emerald-200 bg-white/90 p-4 text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Your starting agenda for the session
            </p>
            <p className="mt-1 font-medium text-ink">“{submittedPayload.question}”</p>
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            setSubmittedPayload(null);
            setQuestion('');
          }}
          className="inline-flex min-h-[44px] items-center rounded-lg border border-emerald-300 bg-white px-4 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100/60 cursor-pointer"
        >
          Submit another question
        </button>
      </div>
    );
  }

  const nameId = `${idPrefix}-name`;
  const emailId = `${idPrefix}-email`;
  const companyId = `${idPrefix}-company`;
  const questionId = `${idPrefix}-question`;

  const mailtoHref = `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(
    `Oryn Demo Request${company.trim() ? ` — ${company.trim()}` : ''}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nCompany: ${company.trim()}\nQuestion: ${question.trim()}`
  )}`;

  return (
    <form
      action="/api/demo"
      method="POST"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={headingId}
      className="space-y-5"
    >
      {/* Honeypot field hidden from users and assistive technologies */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Full name */}
      <div className="space-y-1.5">
        <label htmlFor={nameId} className="block text-sm font-semibold text-ink">
          Full name <span aria-hidden="true" className="text-red-700">*</span>
        </label>
        <input
          ref={nameRef}
          id={nameId}
          name="name"
          type="text"
          required
          autoComplete="name"
          enterKeyHint="next"
          maxLength={120}
          value={name}
          onBlur={() => handleBlur('name')}
          onChange={(e) => handleFieldChange('name', e.target.value)}
          aria-invalid={touched.name && errors.name ? 'true' : undefined}
          aria-describedby={touched.name && errors.name ? `${nameId}-error` : undefined}
          className="oryn-input"
          placeholder="Jordan Taylor"
        />
        {touched.name && errors.name && (
          <p id={`${nameId}-error`} className="flex items-center gap-1.5 text-xs font-medium text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.name}
          </p>
        )}
      </div>

      {/* Work email */}
      <div className="space-y-1.5">
        <label htmlFor={emailId} className="block text-sm font-semibold text-ink">
          Work email <span aria-hidden="true" className="text-red-700">*</span>
        </label>
        <input
          ref={emailRef}
          id={emailId}
          name="email"
          type="email"
          required
          autoComplete="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          maxLength={160}
          value={email}
          onBlur={() => handleBlur('email')}
          onChange={(e) => handleFieldChange('email', e.target.value)}
          aria-invalid={touched.email && errors.email ? 'true' : undefined}
          aria-describedby={touched.email && errors.email ? `${emailId}-error` : undefined}
          className="oryn-input"
          placeholder="jordan@company.com"
        />
        {touched.email && errors.email && (
          <p id={`${emailId}-error`} className="flex items-center gap-1.5 text-xs font-medium text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.email}
          </p>
        )}
      </div>

      {/* Company */}
      <div className="space-y-1.5">
        <label htmlFor={companyId} className="block text-sm font-semibold text-ink">
          Company <span aria-hidden="true" className="text-red-700">*</span>
        </label>
        <input
          ref={companyRef}
          id={companyId}
          name="company"
          type="text"
          required
          autoComplete="organization"
          enterKeyHint="next"
          maxLength={120}
          value={company}
          onBlur={() => handleBlur('company')}
          onChange={(e) => handleFieldChange('company', e.target.value)}
          aria-invalid={touched.company && errors.company ? 'true' : undefined}
          aria-describedby={touched.company && errors.company ? `${companyId}-error` : undefined}
          className="oryn-input"
          placeholder="Northstar Distribution"
        />
        {touched.company && errors.company && (
          <p id={`${companyId}-error`} className="flex items-center gap-1.5 text-xs font-medium text-red-700">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.company}
          </p>
        )}
      </div>

      {/* Focus area: 4 mutually exclusive options as visible radio buttons per forms guidance */}
      {!compact && (
        <fieldset className="space-y-2 border-0 p-0 m-0">
          <legend className="text-sm font-semibold text-ink mb-2">
            Primary focus
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {ROLE_OPTIONS.map((option) => {
              const optionId = `${idPrefix}-role-${option.value}`;
              return (
                <label
                  key={option.value}
                  htmlFor={optionId}
                  className="flex min-h-[48px] items-center gap-2.5 rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-sm font-medium text-ink cursor-pointer hover:bg-surface-muted/60"
                >
                  <input
                    id={optionId}
                    type="radio"
                    name="role"
                    value={option.value}
                    checked={role === option.value}
                    onChange={(e) => setRole(e.target.value)}
                    className="oryn-radio"
                  />
                  <span>{option.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Optional business question */}
      <div className="space-y-1.5">
        <label htmlFor={questionId} className="block text-sm font-semibold text-ink">
          What question is your team trying to answer?{' '}
          <span className="font-normal text-ink-muted">(Optional)</span>
        </label>
        <textarea
          id={questionId}
          name="question"
          maxLength={400}
          rows={compact ? 3 : 4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          aria-describedby={`${questionId}-help`}
          className="oryn-textarea"
          placeholder="Example: Which customers drove our Q4 drop in net sales, or which tables can our sales assistant query?"
        />
        <p id={`${questionId}-help`} className="text-xs text-ink-muted">
          Optional — helps us open the demo with a scenario relevant to your agenda.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex flex-col gap-2 rounded-lg border border-red-300 bg-red-50 px-3.5 py-3 text-xs font-medium text-red-900"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
          <a
            href={mailtoHref}
            className="inline-flex w-fit items-center font-semibold text-red-900 underline"
          >
            Email {SITE.contactEmail} with your details →
          </a>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-lg oryn-primary px-6 py-3 text-sm font-semibold disabled:opacity-60 cursor-pointer"
        >
          {isSubmitting ? 'Sending request…' : 'Request a demo'}
        </button>
        <span className="text-xs text-ink-muted">
          No commitment. We reply within one business day.
        </span>
      </div>
    </form>
  );
}
