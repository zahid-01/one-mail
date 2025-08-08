const nodemailer = require('nodemailer');
require('dotenv').config();

// Test email configuration
const testEmail = async () => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    // Verify transporter configuration
    console.log('🔍 Verifying SMTP configuration...');
    await transporter.verify();
    console.log('✅ SMTP configuration is valid!');

    // Test email options
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.SMTP_USER, // Send to yourself for testing
      subject: 'Test Email from MailerNw',
      text: 'This is a test email sent from MailerNw application.',
      html: `
        <h1>Test Email from MailerNw</h1>
        <p>This is a test email sent from the <strong>MailerNw</strong> application.</p>
        <p>If you received this email, your SMTP configuration is working correctly!</p>
        <hr>
        <p><small>Sent at: ${new Date().toLocaleString()}</small></p>
      `
    };

    // Send email
    console.log('📧 Sending test email...');
    const info = await transporter.sendMail(mailOptions);
    
    console.log('✅ Test email sent successfully!');
    console.log('📋 Email details:');
    console.log(`   Message ID: ${info.messageId}`);
    console.log(`   Response: ${info.response}`);
    console.log(`   To: ${mailOptions.to}`);
    console.log(`   Subject: ${mailOptions.subject}`);

  } catch (error) {
    console.error('❌ Error sending test email:', error.message);
    
    if (error.code === 'EAUTH') {
      console.log('\n💡 Authentication Error Tips:');
      console.log('   - Check your SMTP_USER and SMTP_PASS in .env file');
      console.log('   - For Gmail, make sure to use an App Password');
      console.log('   - Enable 2-factor authentication on your Gmail account');
    } else if (error.code === 'ECONNECTION') {
      console.log('\n💡 Connection Error Tips:');
      console.log('   - Check your SMTP_HOST and SMTP_PORT in .env file');
      console.log('   - Verify your internet connection');
      console.log('   - Check if your firewall is blocking the connection');
    }
  }
};

// Run test if this file is executed directly
if (require.main === module) {
  console.log('🚀 Starting email test...\n');
  testEmail();
}

module.exports = { testEmail };
