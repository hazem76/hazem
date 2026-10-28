'use server'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'message', string>>
  values?: { name: string; email: string; message: string }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  if (formData.get('company')) {
    return { status: 'success', message: 'Thanks! Your message has been sent.' }
  }

  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()
  const values = { name, email, message }

  const errors: ContactState['errors'] = {}
  if (name.length < 2 || name.length > 100) errors.name = 'Please enter your name (2–100 characters).'
  if (!EMAIL_RE.test(email) || email.length > 200) errors.email = 'Please enter a valid email address.'
  if (message.length < 10 || message.length > 5000)
    errors.message = 'Message should be between 10 and 5000 characters.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', errors, values }
  }

  // Delivery hook: plug in an email provider (e.g. Resend) or a database insert here.
  await new Promise((r) => setTimeout(r, 600))

  return {
    status: 'success',
    message: `Thanks, ${name.split(' ')[0]}! Your message has been received — I'll get back to you soon.`,
  }
}
