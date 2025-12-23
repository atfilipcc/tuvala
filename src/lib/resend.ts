import { Resend } from 'resend'

if (!process.env.RESEND_API_KEY) {
  console.warn('Missing RESEND_API_KEY environment variable - email sending will be disabled')
}

export const resend = process.env.RESEND_API_KEY 
  ? new Resend(process.env.RESEND_API_KEY)
  : null

