'use client'

import { useActionState, useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { submitContact, type ContactState } from '@/app/actions/contact'

const initialState: ContactState = { status: 'idle' }

const fieldClass =
  'w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:border-cyan/60 focus:ring-2 focus:ring-cyan/20 aria-[invalid=true]:border-destructive/70'

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState)
  const [formKey, setFormKey] = useState(0)

  if (state.status === 'success' && formKey === 0) {
    return (
      <div
        role="status"
        className="flex h-full min-h-[420px] flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-300"
      >
        <span className="glow-cyan flex size-16 items-center justify-center rounded-full bg-cyan/10 text-cyan">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">{state.message}</p>
        <button
          type="button"
          onClick={() => setFormKey((k) => k + 1)}
          className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium hover:border-cyan/60 hover:text-cyan"
        >
          Send another message
        </button>
      </div>
    )
  }

  const v = state.status === 'error' ? state.values : undefined
  const e = state.status === 'error' ? state.errors : undefined

  return (
    <form
      key={formKey}
      action={(fd) => {
        setFormKey(0)
        return formAction(fd)
      }}
      noValidate
      className="space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={e?.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v?.name}
            placeholder="Your name"
            aria-invalid={!!e?.name}
            aria-describedby={e?.name ? 'name-error' : undefined}
            className={fieldClass}
          />
        </Field>
        <Field label="Email" id="email" error={e?.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v?.email}
            placeholder="you@company.com"
            aria-invalid={!!e?.email}
            aria-describedby={e?.email ? 'email-error' : undefined}
            className={fieldClass}
          />
        </Field>
      </div>

      <Field label="Message" id="message" error={e?.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={v?.message}
          placeholder="Tell me about your project, team, or idea..."
          aria-invalid={!!e?.message}
          aria-describedby={e?.message ? 'message-error' : undefined}
          className={cn(fieldClass, 'resize-none')}
        />
      </Field>

      {state.status === 'error' && state.message && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="glow-cyan bg-gradient-brand inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium text-primary-foreground transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="size-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  )
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string
  id: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground/90">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
