import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

let transporter = null;

export const getTransporter = () => {
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: smtpUser && smtpPass ? { user: smtpUser, pass: smtpPass } : undefined,
  });
  return transporter;
};

export const sendMail = async ({ to, subject, html }) => {
  const t = getTransporter();
  const from = process.env.SMTP_USER || 'no-reply@ayrwanda.org';
  await t.sendMail({ from, to, subject, html });
};

export const notifyAdmins = async (subject, html) => {
  const adminList = (process.env.ADMIN_EMAIL || '').split(',').map(s => s.trim()).filter(Boolean);
  if (adminList.length === 0) return;
  await sendMail({ to: adminList.join(','), subject, html });
};

export const healthCheckEmail = async () => {
  try {
    await getTransporter().verify();
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message };
  }
};


