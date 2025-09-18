import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const testEmailService = async () => {
  console.log('🔧 Testing Email Service Configuration...\n');
  
  // Display configuration (masked password)
  console.log('📧 Email Configuration:');
  console.log(`   User: ${process.env.SMTP_USER}`);
  console.log(`   Password: ${process.env.SMTP_PASS ? '***' + process.env.SMTP_PASS.slice(-4) : 'undefined'}`);
  console.log(`   From Address: ${process.env.EMAIL_FROM_ADDRESS}`);
  console.log(`   From Name: ${process.env.EMAIL_FROM_NAME}`);
  console.log(`   Admin Email: ${process.env.ADMIN_EMAIL}\n`);
  
  // Create transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    },
    debug: true,
    logger: true
  });
  
  try {
    // Test connection
    console.log('🔌 Testing SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP connection successful!\n');
    
    // Test sending email
    console.log('📤 Testing email sending...');
    const testEmail = {
      from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_FROM_ADDRESS}>`,
      to: process.env.SMTP_USER, // Send to self for testing
      subject: 'Test Email from AY Rwanda System',
      html: `
        <h2>🎉 Email Service Test Successful!</h2>
        <p>This is a test email from the AY Rwanda system.</p>
        <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
        <p><strong>Configuration:</strong></p>
        <ul>
          <li>Service: Gmail</li>
          <li>User: ${process.env.SMTP_USER}</li>
          <li>From: ${process.env.EMAIL_FROM_ADDRESS}</li>
        </ul>
        <p>If you receive this email, your email service is working correctly! 🚀</p>
      `
    };
    
    const result = await transporter.sendMail(testEmail);
    console.log('✅ Email sent successfully!');
    console.log(`   Message ID: ${result.messageId}`);
    console.log(`   Response: ${result.response}\n`);
    
    console.log('🎉 Email service is working perfectly!');
    
  } catch (error) {
    console.error('❌ Email service test failed:');
    console.error(`   Error: ${error.message}`);
    console.error(`   Code: ${error.code}`);
    console.error(`   Response: ${error.response}\n`);
    
    console.log('🔧 Troubleshooting steps:');
    console.log('1. Check if Gmail App Password is correct');
    console.log('2. Verify 2-Factor Authentication is enabled');
    console.log('3. Check Gmail account security settings');
    console.log('4. Try generating a new App Password');
    console.log('5. See EMAIL_TROUBLESHOOTING.md for detailed help');
  }
};

// Run the test
testEmailService().catch(console.error);
