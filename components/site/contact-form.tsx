'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'
import { EMAIL } from '@/lib/site'
import { cn } from '@/lib/utils'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: Fields): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Your message should be at least 10 characters.'
  if (values.message.length > 3000) errors.message = 'Please keep your message under 3000 characters.'
  return errors
}

const FIELDS: { key: keyof Fields; label: string; type?: string; autoComplete?: string; multiline?: boolean }[] = [
  { key: 'name', label: 'Full Name', autoComplete: 'name' },
  { key: 'email', label: 'Email Address', type: 'email', autoComplete: 'email' },
  { key: 'subject', label: 'Subject' },
  { key: 'message', label: 'Message', multiline: true },
]

export function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'opened' | 'error'>('idle')

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      return
    }

    const body = `Hi Yashvi,\n\n${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
    // A new window escapes iframe sandboxes that silently block mailto navigation.
    const opened = window.open(href, '_blank', 'noopener,noreferrer')
    if (!opened) window.location.href = href
    setStatus('opened')
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="glass relative flex flex-col gap-5 rounded-[2rem] p-6 shadow-[0_40px_100px_-50px_var(--violet)] md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map(({ key, label, type = 'text', autoComplete, multiline }) => {
          const id = `contact-${key}`
          const error = errors[key]
          const shared = {
            id,
            name: key,
            value: values[key],
            onChange: update(key),
            'aria-invalid': Boolean(error),
            'aria-describedby': error ? `${id}-error` : undefined,
            className: cn(
              'w-full rounded-xl border bg-background/50 px-4 text-foreground placeholder:text-muted-foreground/60 outline-none transition-all focus:border-lavender focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--violet)_25%,transparent)]',
              error ? 'border-destructive' : 'border-input',
            ),
          }
          return (
            <div key={key} className={cn('flex flex-col gap-2', (key === 'subject' || multiline) && 'sm:col-span-2')}>
              <label htmlFor={id} className="text-sm font-medium">
                {label}
              </label>
              {multiline ? (
                <textarea {...shared} rows={5} className={cn(shared.className, 'resize-none py-3 leading-relaxed')} />
              ) : (
                <input {...shared} type={type} autoComplete={autoComplete} className={cn(shared.className, 'h-12')} />
              )}
              {error && (
                <p id={`${id}-error`} className="text-sm text-destructive">
                  {error}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <button
        type="submit"
        className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_-6px_var(--violet)]"
      >
        Send Message
        <Send className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </button>

      <div aria-live="polite" className="min-h-6 text-sm">
        {status === 'opened' && (
          <p className="flex items-start gap-2 text-success">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              Your email app should now be open with this message ready. Press send there to deliver it. If nothing
              opened, write directly to{' '}
              <a
                href={`mailto:${EMAIL}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {EMAIL}
              </a>
              .
            </span>
          </p>
        )}
        {status === 'error' && (
          <p className="flex items-center gap-2 text-destructive">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            Please fix the highlighted fields and try again.
          </p>
        )}
      </div>
    </form>
  )
}
