import nodemailer from 'nodemailer';

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

function normalizeEnvValue(value) {
  let v = String(value).trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1);
  }
  return v.trim();
}

function getSmtpAuth() {
  const user = normalizeEnvValue(requireEnv('SMTP_USER'));
  let pass = normalizeEnvValue(requireEnv('SMTP_PASS'));
  // Gmail App Passwords are often copied with spaces (xxxx xxxx xxxx xxxx).
  pass = pass.replace(/\s/g, '');
  return { user, pass };
}

function getSmtpConfig() {
  const port = Number(process.env.SMTP_PORT || 587);
  const secure =
    process.env.SMTP_SECURE === 'true' || (port === 465 && process.env.SMTP_SECURE !== 'false');

  return {
    host: normalizeEnvValue(requireEnv('SMTP_HOST')),
    port,
    secure,
    auth: getSmtpAuth(),
  };
}

export function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      (process.env.CONTACT_TO || process.env.SMTP_USER),
  );
}

export async function sendContactEmail({ name, email, service, message }) {
  const transporter = nodemailer.createTransport(getSmtpConfig());

  const to = process.env.CONTACT_TO || process.env.SMTP_USER;
  const from = process.env.SMTP_FROM || `"Sharp Computers" <${process.env.SMTP_USER}>`;
  const subject = `[Contact] ${service || 'General Inquiry'} — ${name}`;

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Service: ${service || 'General Inquiry'}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const html = `
    <h2>New contact message — Sharp Computers</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
    <p><strong>Service:</strong> ${escapeHtml(service || 'General Inquiry')}</p>
    <hr />
    <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
  `;

  await transporter.sendMail({
    from,
    to,
    replyTo: email,
    subject,
    text,
    html,
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}