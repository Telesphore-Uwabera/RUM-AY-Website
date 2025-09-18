import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('🔧 Environment Variables Test:');
console.log('================================');
console.log(`SMTP_USER: ${process.env.SMTP_USER}`);
console.log(`SMTP_PASS: ${process.env.SMTP_PASS ? '***' + process.env.SMTP_PASS.slice(-4) : 'undefined'}`);
console.log(`EMAIL_FROM_ADDRESS: ${process.env.EMAIL_FROM_ADDRESS}`);
console.log(`EMAIL_FROM_NAME: ${process.env.EMAIL_FROM_NAME}`);
console.log(`ADMIN_EMAIL: ${process.env.ADMIN_EMAIL}`);
console.log('================================');

if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
  console.log('❌ Missing email credentials!');
  process.exit(1);
} else {
  console.log('✅ Email credentials found!');
}
