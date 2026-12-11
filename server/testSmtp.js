import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

function normalizeEnvValue(value) {
  if (value == null || value === '') return '';
  let v = String(value).trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1).trim();
  }
  return v;
}

const user = normalizeEnvValue(process.env.SMTP_USER);
let pass = normalizeEnvValue(process.env.SMTP_PASS);
pass = pass.replace(/\s/g, '');

const host = normalizeEnvValue(process.env.SMTP_HOST) || 'smtp.gmail.com';
const port = Number(process.env.SMTP_PORT || 587);
const secure = process.env.SMTP_SECURE === 'true' || port === 465;
const to = normalizeEnvValue(process.env.CONTACT_TO) || user;
const from = normalizeEnvValue(process.env.SMTP_FROM) || `"Sharp Computers Test" <${user}>`;

console.log('SMTP test configuration:');
console.log('  host:', host);
console.log('  port:', port);
console.log('  secure:', secure);
console.log('  user:', user);
console.log('  pass length:', pass.length, pass.length === 16 ? '(ok for Gmail app password)' : '(expected 16 chars)');
console.log('  from:', from);
console.log('  to:', to);

if (!user || !pass) {
  console.error('Missing SMTP_USER or SMTP_PASS in .env');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  host,
  port,
  secure,
  auth: { user, pass },
});

try {
  console.log('\nVerifying SMTP login...');
  await transporter.verify();
  console.log('SMTP verify: OK');

  const info = await transporter.sendMail({
    from,
    to,
    subject: 'Sharp Computers — SMTP test',
    text: 'Test message from server/testSmtp.js (empty body check).',
    html: '<p>Test message from <code>server/testSmtp.js</code>.</p>',
  });

  console.log('Send test: OK');
  console.log('  messageId:', info.messageId);
  console.log('  response:', info.response);
} catch (err) {
  console.error('\nSMTP test FAILED');
  console.error('  code:', err.code);
  console.error('  message:', err.message);
  if (err.code === 'EAUTH') {
    console.error('\nTips:');
    console.error('  - Use https://myaccount.google.com/apppasswords (2-Step Verification required)');
    console.error('  - SMTP_USER and App Password must be for the same Google account');
    console.error('  - SMTP_FROM address should match SMTP_USER');
  }
  process.exit(1);
}