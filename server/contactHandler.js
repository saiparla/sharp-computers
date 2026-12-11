import { isSmtpConfigured, sendContactEmail } from './sendContactEmail.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(body) {
  const name = String(body?.name || '').trim();
  const email = String(body?.email || '').trim();
  const service = String(body?.service || 'General Inquiry').trim();
  const message = String(body?.message || '').trim();

  if (!name || name.length < 2) {
    return { error: 'Please enter your name.' };
  }
  if (!email || !EMAIL_RE.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!message || message.length < 10) {
    return { error: 'Please enter a message (at least 10 characters).' };
  }
  if (message.length > 5000) {
    return { error: 'Message is too long.' };
  }

  return { data: { name, email, service, message } };
}

/**
 * @returns {Promise<{ statusCode: number, body: object }>}
 */
export async function handleContactSubmission(body) {
  if (!isSmtpConfigured()) {
    return {
      statusCode: 503,
      body: {
        ok: false,
        error: 'Email is not configured. Set SMTP_* environment variables.',
      },
    };
  }

  const validated = validateContactPayload(body);
  if (validated.error) {
    return { statusCode: 400, body: { ok: false, error: validated.error } };
  }

  try {
    await sendContactEmail(validated.data);
    return {
      statusCode: 200,
      body: { ok: true, message: 'Thank you! We will get back to you soon.' },
    };
  } catch (err) {
    console.error('[contact-api]', err);
    if (err.code === 'EAUTH') {
      return {
        statusCode: 500,
        body: {
          ok: false,
          error:
            'Email could not sign in to Gmail. Use an App Password (not your normal Gmail password), match SMTP_USER to that account, and set SMTP_FROM to the same address.',
        },
      };
    }
    return {
      statusCode: 500,
      body: {
        ok: false,
        error: 'Could not send your message. Please try again or email us directly.',
      },
    };
  }
}