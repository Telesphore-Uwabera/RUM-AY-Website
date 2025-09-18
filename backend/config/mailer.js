import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

let transporter = null;

export const getTransporter = () => {
  if (transporter) return transporter;
  
  console.log('Email Configuration:', {
    user: smtpUser,
    pass: smtpPass ? '***' + smtpPass.slice(-4) : 'undefined',
    host: smtpHost,
    port: smtpPort
  });
  
  // Check if credentials are available
  if (!smtpUser || !smtpPass) {
    throw new Error('Missing email credentials. Please check SMTP_USER and SMTP_PASS environment variables.');
  }
  
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: smtpUser,
      pass: smtpPass
    },
    debug: true, // Enable debug logging
    logger: true // Enable logger
  });
  
  return transporter;
};

export const sendMail = async ({ to, subject, html }) => {
  const t = getTransporter();
  const from = process.env.EMAIL_FROM_ADDRESS || process.env.SMTP_USER || 'no-reply@ayrwanda.org';
  const fromName = process.env.EMAIL_FROM_NAME || 'Adventist Youth Rwanda';
  await t.sendMail({ 
    from: `"${fromName}" <${from}>`, 
    to, 
    subject, 
    html 
  });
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


