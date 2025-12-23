import nodemailer from 'nodemailer'

// Create reusable transporter with Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

interface ContactFormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
  source?: string
}

export async function sendContactEmail(data: ContactFormData) {
  const { name, email, phone, service, message, source } = data
  const toEmail = process.env.GMAIL_USER || 'aaaremodelsllc@gmail.com'

  // Email to business owner
  const businessEmailOptions = {
    from: {
      name: 'AAA Remodels Website',
      address: toEmail,
    },
    to: toEmail,
    replyTo: {
      name: name,
      address: email,
    },
    subject: `🏠 New Lead: ${service} - ${name}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f4f4f4; padding: 20px;">
          <tr>
            <td align="center">
              <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <!-- Header -->
                <tr>
                  <td style="background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%); padding: 30px; text-align: center;">
                    <h1 style="color: #ffffff; margin: 0; font-size: 24px;">New Contact Form Submission</h1>
                    <p style="color: #93c5fd; margin: 10px 0 0 0; font-size: 14px;">AAA Remodels Lead Notification</p>
                  </td>
                </tr>

                <!-- Content -->
                <tr>
                  <td style="padding: 30px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                          <strong style="color: #374151; display: inline-block; width: 120px;">Name:</strong>
                          <span style="color: #1f2937;">${name}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                          <strong style="color: #374151; display: inline-block; width: 120px;">Email:</strong>
                          <a href="mailto:${email}" style="color: #1e40af; text-decoration: none;">${email}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                          <strong style="color: #374151; display: inline-block; width: 120px;">Phone:</strong>
                          <a href="tel:${phone}" style="color: #1e40af; text-decoration: none;">${phone}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                          <strong style="color: #374151; display: inline-block; width: 120px;">Service:</strong>
                          <span style="color: #1f2937; background-color: #dbeafe; padding: 4px 12px; border-radius: 4px; font-weight: 500;">${service}</span>
                        </td>
                      </tr>
                      ${source ? `
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #e5e7eb;">
                          <strong style="color: #374151; display: inline-block; width: 120px;">Source Page:</strong>
                          <span style="color: #6b7280; font-size: 14px;">${source}</span>
                        </td>
                      </tr>
                      ` : ''}
                    </table>

                    <!-- Message Box -->
                    <div style="margin-top: 24px; padding: 20px; background-color: #f8fafc; border-radius: 8px; border-left: 4px solid #1e40af;">
                      <h3 style="margin: 0 0 12px 0; color: #374151; font-size: 16px;">Project Details:</h3>
                      <p style="margin: 0; color: #4b5563; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                    </div>

                    <!-- Action Buttons -->
                    <div style="margin-top: 30px; text-align: center;">
                      <a href="tel:${phone}" style="display: inline-block; background-color: #1e40af; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; margin-right: 10px;">📞 Call Now</a>
                      <a href="mailto:${email}" style="display: inline-block; background-color: #059669; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">✉️ Reply</a>
                    </div>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e5e7eb;">
                    <p style="margin: 0; color: #6b7280; font-size: 12px;">
                      This email was sent from the AAA Remodels website contact form.
                      <br>
                      Received at ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
    text: `
NEW LEAD - AAA REMODELS
========================

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}
${source ? `Source Page: ${source}` : ''}

Project Details:
${message}

------------------------
Received at ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} EST
This email was sent from the AAA Remodels website contact form.
    `,
  }

  // Send confirmation email to customer
  const customerEmailOptions = {
    from: {
      name: 'AAA Remodels LLC',
      address: toEmail,
    },
    to: email,
    subject: `Thank you for contacting AAA Remodels!`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f4f4f4; padding: 20px;">
          <tr>
            <td align="center">
              <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <!-- Header -->
                <tr>
                  <td style="background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%); padding: 30px; text-align: center;">
                    <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Thank You, ${name.split(' ')[0]}!</h1>
                    <p style="color: #93c5fd; margin: 10px 0 0 0; font-size: 14px;">We've received your message</p>
                  </td>
                </tr>

                <!-- Content -->
                <tr>
                  <td style="padding: 30px;">
                    <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                      Thank you for reaching out to AAA Remodels! We've received your inquiry about <strong>${service}</strong> and one of our team members will be in touch within 24 hours.
                    </p>

                    <div style="background-color: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 20px; margin: 20px 0;">
                      <h3 style="color: #166534; margin: 0 0 10px 0; font-size: 16px;">What happens next?</h3>
                      <ul style="color: #166534; margin: 0; padding-left: 20px; line-height: 1.8;">
                        <li>We'll review your project details</li>
                        <li>A team member will call or email you</li>
                        <li>We'll schedule a free consultation if needed</li>
                      </ul>
                    </div>

                    <p style="color: #374151; font-size: 16px; line-height: 1.6; margin: 20px 0;">
                      Need to reach us sooner? Give us a call!
                    </p>

                    <div style="text-align: center; margin: 30px 0;">
                      <a href="tel:9042581619" style="display: inline-block; background-color: #1e40af; color: #ffffff; padding: 14px 28px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 18px;">📞 (904) 258-1619</a>
                    </div>

                    <p style="color: #6b7280; font-size: 14px; line-height: 1.6; margin: 20px 0 0 0;">
                      Best regards,<br>
                      <strong style="color: #374151;">The AAA Remodels Team</strong>
                    </p>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="background-color: #1e3a8a; padding: 20px; text-align: center;">
                    <p style="margin: 0 0 10px 0; color: #93c5fd; font-size: 14px;">
                      AAA Remodels LLC<br>
                      Jacksonville, FL | (904) 258-1619
                    </p>
                    <p style="margin: 0; color: #60a5fa; font-size: 12px;">
                      Kitchen Remodeling • Bathroom Renovation • Whole Home Updates
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `,
    text: `
Thank you for contacting AAA Remodels!

Hi ${name.split(' ')[0]},

Thank you for reaching out to AAA Remodels! We've received your inquiry about ${service} and one of our team members will be in touch within 24 hours.

What happens next?
- We'll review your project details
- A team member will call or email you
- We'll schedule a free consultation if needed

Need to reach us sooner? Give us a call at (904) 258-1619

Best regards,
The AAA Remodels Team

---
AAA Remodels LLC
Jacksonville, FL | (904) 258-1619
Kitchen Remodeling • Bathroom Renovation • Whole Home Updates
    `,
  }

  // Send both emails
  await Promise.all([
    transporter.sendMail(businessEmailOptions),
    transporter.sendMail(customerEmailOptions),
  ])
}