# MailerNw - Express.js Email Service

A robust Express.js application for sending emails using SMTP with features like rate limiting, validation, and security middleware.

## Features

- ✅ SMTP email sending with Nodemailer
- ✅ Rate limiting to prevent abuse
- ✅ Input validation with express-validator
- ✅ Security headers with Helmet
- ✅ CORS support
- ✅ Environment variable configuration
- ✅ Health check endpoint
- ✅ Error handling middleware
- ✅ Support for HTML emails and attachments

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- SMTP credentials (Gmail, Outlook, or any SMTP provider)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd MailerNw
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
```

4. Edit the `.env` file with your SMTP credentials:
```env
# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Server Configuration
PORT=3000
NODE_ENV=development

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## SMTP Configuration

### Gmail Setup
1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
3. Use the generated password in your `.env` file

### Other SMTP Providers
- **Outlook/Hotmail**: `smtp-mail.outlook.com:587`
- **Yahoo**: `smtp.mail.yahoo.com:587`
- **Custom SMTP**: Use your provider's SMTP settings

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoints

### 1. Health Check
```http
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "uptime": 123.456
}
```

### 2. Send Email
```http
POST /send-email
```

**Request Body:**
```json
{
  "to": "recipient@example.com",
  "subject": "Test Email",
  "text": "This is a plain text email",
  "html": "<h1>This is an HTML email</h1>",
  "cc": ["cc@example.com"],
  "bcc": ["bcc@example.com"],
  "attachments": [
    {
      "filename": "document.pdf",
      "content": "base64-encoded-content",
      "contentType": "application/pdf"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Email sent successfully",
  "messageId": "<message-id>",
  "response": "250 Message accepted"
}
```

## Example Usage

### Using cURL
```bash
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "Hello from MailerNw",
    "text": "This is a test email sent from MailerNw!",
    "html": "<h1>Hello!</h1><p>This is a test email sent from <strong>MailerNw</strong>!</p>"
  }'
```

### Using JavaScript/Fetch
```javascript
const response = await fetch('http://localhost:3000/send-email', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    to: 'recipient@example.com',
    subject: 'Test Email',
    text: 'This is a test email',
    html: '<h1>Test Email</h1><p>This is a test email</p>'
  })
});

const result = await response.json();
console.log(result);
```

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `400` - Validation errors
- `429` - Rate limit exceeded
- `500` - Server errors

## Security Features

- **Rate Limiting**: Prevents abuse by limiting requests per IP
- **Helmet**: Security headers for protection against common vulnerabilities
- **Input Validation**: Validates all email inputs
- **CORS**: Configurable cross-origin resource sharing
- **Environment Variables**: Sensitive data stored in environment variables

## Development

### Project Structure
```
MailerNw/
├── server.js          # Main application file
├── package.json       # Dependencies and scripts
├── env.example        # Environment variables template
├── README.md          # This file
└── .env              # Environment variables (create this)
```

### Available Scripts
- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run tests (not implemented yet)

## Troubleshooting

### Common Issues

1. **Authentication Error**
   - Ensure your SMTP credentials are correct
   - For Gmail, use an App Password instead of your regular password
   - Check if 2-factor authentication is enabled

2. **Connection Timeout**
   - Verify SMTP host and port settings
   - Check firewall settings
   - Ensure network connectivity

3. **Rate Limiting**
   - The API has rate limiting enabled (100 requests per 15 minutes by default)
   - Adjust limits in the `.env` file if needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
