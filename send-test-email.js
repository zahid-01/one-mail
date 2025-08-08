const nodemailer = require("nodemailer");
require("dotenv").config();

// Test email configuration
const sendTestEmail = async () => {
  try {
    // Check if environment variables are set
    if (
      !process.env.SMTP_HOST ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS
    ) {
      console.error("❌ Environment variables not configured!");
      console.log(
        "💡 Please make sure you have a .env file with the following variables:"
      );
      console.log("   SMTP_HOST=smtp.gmail.com");
      console.log("   SMTP_PORT=587");
      console.log("   SMTP_USER=your-email@gmail.com");
      console.log("   SMTP_PASS=your-app-password");
      return;
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Verify transporter configuration
    console.log("🔍 Verifying SMTP configuration...");
    await transporter.verify();
    console.log("✅ SMTP configuration is valid!");

    // Test email options
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: "dev.zahidhk@gmail.com",
      subject: "Test Email from MailerNw - Express.js Email Service",
      text: `Hello!

This is a test email sent from your MailerNw Express.js application.

Features included:
- SMTP email sending with Nodemailer
- Rate limiting to prevent abuse
- Input validation with express-validator
- Security headers with Helmet
- CORS support
- Environment variable configuration
- Health check endpoint
- Error handling middleware
- Support for HTML emails and attachments

If you received this email, your email service is working perfectly!

Sent at: ${new Date().toLocaleString()}

Best regards,
MailerNw Team`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Test Email from MailerNw</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    max-width: 600px;
                    margin: 0 auto;
                    padding: 20px;
                    background-color: #f4f4f4;
                }
                .email-container {
                    background-color: #ffffff;
                    padding: 30px;
                    border-radius: 8px;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }
                .header {
                    text-align: center;
                    border-bottom: 2px solid #007bff;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }
                .header h1 {
                    color: #007bff;
                    margin: 0;
                }
                .content {
                    margin-bottom: 30px;
                }
                .footer {
                    text-align: center;
                    padding-top: 20px;
                    border-top: 1px solid #eee;
                    color: #666;
                    font-size: 12px;
                }
                .feature-list {
                    background-color: #f8f9fa;
                    padding: 15px;
                    border-radius: 5px;
                    margin: 20px 0;
                }
                .feature-list ul {
                    margin: 0;
                    padding-left: 20px;
                }
                .feature-list li {
                    margin: 5px 0;
                }
            </style>
        </head>
        <body>
            <div class="email-container">
                <div class="header">
                    <h1>MailerNw</h1>
                    <p>Express.js Email Service</p>
                </div>
                
                <div class="content">
                    <h2>Hello! 👋</h2>
                    <p>This is a test email sent from your <strong>MailerNw</strong> Express.js application.</p>
                    
                    <p>If you're seeing this email, congratulations! Your email service is working perfectly. 🎉</p>
                    
                    <div class="feature-list">
                        <h3>Features included in your email service:</h3>
                        <ul>
                            <li>✅ SMTP email sending with Nodemailer</li>
                            <li>✅ Rate limiting to prevent abuse</li>
                            <li>✅ Input validation with express-validator</li>
                            <li>✅ Security headers with Helmet</li>
                            <li>✅ CORS support</li>
                            <li>✅ Environment variable configuration</li>
                            <li>✅ Health check endpoint</li>
                            <li>✅ Error handling middleware</li>
                            <li>✅ Support for HTML emails and attachments</li>
                        </ul>
                    </div>
                    
                    <p>Your email service is now ready to handle email sending requests!</p>
                </div>
                
                <div class="footer">
                    <p>This email was sent from MailerNw at ${new Date().toLocaleString()}</p>
                    <p>© 2024 MailerNw. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
      `,
    };

    // Send email
    console.log("📧 Sending test email to dev.zahidhk@gmail.com...");
    const info = await transporter.sendMail(mailOptions);

    console.log("✅ Test email sent successfully!");
    console.log("📋 Email details:");
    console.log(`   Message ID: ${info.messageId}`);
    console.log(`   Response: ${info.response}`);
    console.log(`   To: ${mailOptions.to}`);
    console.log(`   Subject: ${mailOptions.subject}`);
    console.log(`   From: ${mailOptions.from}`);
  } catch (error) {
    console.error("❌ Error sending test email:", error.message);

    if (error.code === "EAUTH") {
      console.log("\n💡 Authentication Error Tips:");
      console.log("   - Check your SMTP_USER and SMTP_PASS in .env file");
      console.log("   - For Gmail, make sure to use an App Password");
      console.log("   - Enable 2-factor authentication on your Gmail account");
      console.log(
        "   - Generate an App Password: Google Account → Security → 2-Step Verification → App passwords"
      );
    } else if (error.code === "ECONNECTION") {
      console.log("\n💡 Connection Error Tips:");
      console.log("   - Check your SMTP_HOST and SMTP_PORT in .env file");
      console.log("   - Verify your internet connection");
      console.log("   - Check if your firewall is blocking the connection");
    } else {
      console.log("\n💡 General Error Tips:");
      console.log(
        "   - Make sure your .env file exists and has the correct SMTP settings"
      );
      console.log(
        "   - Verify that all required environment variables are set"
      );
      console.log("   - Check the error message above for specific details");
    }
  }
};

// Run the test
console.log("🚀 Starting email test to dev.zahidhk@gmail.com...\n");
sendTestEmail();
