import { randomUUID } from 'node:crypto';



const recentRequests = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const apiKey = env.RESEND_API_KEY;
  const fromEmail = env.RESEND_FROM_EMAIL;
  const emailProvider = env.EMAIL_PROVIDER || 'resend';
  const gmailUser = env.GMAIL_USER;
  const googleOAuthClientId = env.GOOGLE_OAUTH_CLIENT_ID;
  const googleOAuthClientSecret = env.GOOGLE_OAUTH_CLIENT_SECRET;
  const googleOAuthRefreshToken = env.GOOGLE_OAUTH_REFRESH_TOKEN;

  if (emailProvider === 'resend' && (!apiKey || !fromEmail)) {
    return res.status(503).json({ error: 'Newsletter email is not configured yet.' });
  }
  if (emailProvider === 'gmail' && (!gmailUser || !googleOAuthClientId || !googleOAuthClientSecret || !googleOAuthRefreshToken)) {
    return res.status(503).json({ error: 'Gmail OAuth email is not configured yet.' });
  }
  if (!['resend', 'gmail'].includes(emailProvider)) {
    return res.status(503).json({ error: 'The configured email provider is not supported.' });
  }

  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const consent = req.body?.consent === true;
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }
  if (!consent) {
    return res.status(400).json({ error: 'Please agree to receive the welcome offer email.' });
  }

  const now = Date.now();
  for (const [ip, request] of recentRequests) {
    if (now - request.startedAt >= RATE_LIMIT_WINDOW_MS) {
      recentRequests.delete(ip);
    }
  }

  const forwardedFor = req.headers?.['x-forwarded-for'];
  const forwardedIp = typeof forwardedFor === 'string' ? forwardedFor.split(',')[0].trim() : '';
  const clientIp = forwardedIp || req.socket?.remoteAddress || `email:${email.toLowerCase()}`;
  const recentRequest = recentRequests.get(clientIp);
  if (recentRequest && now - recentRequest.startedAt < RATE_LIMIT_WINDOW_MS) {
    return res.status(429).json({ error: 'Please wait a minute before trying again.' });
  }
  const requestToken = Symbol('newsletter-request');
  recentRequests.set(clientIp, { startedAt: now, token: requestToken });
  const releaseRateLimit = () => {
    if (recentRequests.get(clientIp)?.token === requestToken) {
      recentRequests.delete(clientIp);
    }
  };

  // A new signup attempt is a new send. Reusing a key derived only from the
  // email makes Resend replay the first success for up to 24 hours without
  // delivering another message.
  const idempotencyKey = `shopmycart-welcome20:${randomUUID()}`;
  const subject = 'Your ShopMyCart 20% welcome offer';
  const plainText = 'Thanks for joining ShopMyCart. Your welcome offer is ready: use code WELCOME20 at checkout for 20% off your next order. Enter the code in the coupon field at checkout. If you did not request this email, you can ignore it.';
  const html = `
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">
      Your ShopMyCart welcome discount is ready. Use WELCOME20 at checkout.
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0;padding:32px 12px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e2e8f0;border-radius:20px;overflow:hidden">
          <tr><td style="padding:24px 28px;background:#0f172a;color:#ffffff">
            <div style="font-size:20px;line-height:1.2;font-weight:800;letter-spacing:-0.4px">Shop<span style="color:#f97316">MyCart</span></div>
            <div style="padding-top:8px;font-size:11px;line-height:1.4;font-weight:700;letter-spacing:1.5px;color:#cbd5e1">YOUR NEXT PAIR STARTS HERE</div>
          </td></tr>
          <tr><td style="padding:32px 28px 12px">
            <div style="display:inline-block;padding:6px 10px;border-radius:999px;background:#fff7ed;color:#c2410c;font-size:11px;font-weight:700;letter-spacing:1px">WELCOME OFFER</div>
            <h1 style="margin:16px 0 10px;font-size:30px;line-height:1.15;letter-spacing:-0.7px;color:#0f172a">A little something for your next pair.</h1>
            <p style="margin:0;color:#475569;font-size:16px;line-height:1.6">Thanks for joining ShopMyCart. Enjoy <strong style="color:#ea580c">20% off your next order</strong> with this welcome code:</p>
          </td></tr>
          <tr><td style="padding:20px 28px 26px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fff7ed;border:1px dashed #fb923c;border-radius:14px">
              <tr><td align="center" style="padding:20px 12px">
                <div style="font-size:11px;line-height:1.4;font-weight:700;letter-spacing:1.4px;color:#9a3412">YOUR DISCOUNT CODE</div>
                <div style="padding-top:8px;font-size:29px;line-height:1.2;font-weight:800;letter-spacing:3px;color:#c2410c">WELCOME20</div>
              </td></tr>
            </table>
            <p style="margin:20px 0 0;color:#334155;font-size:14px;line-height:1.6"><strong>How to use it:</strong> Enter WELCOME20 in the coupon field at checkout.</p>
          </td></tr>
          <tr><td style="padding:18px 28px 24px;border-top:1px solid #e2e8f0;color:#64748b;font-size:12px;line-height:1.6">
            You received this email because you signed up for the ShopMyCart welcome offer. If you did not request it, you can ignore this message.
          </td></tr>
        </table>
        <div style="padding:16px 8px 0;color:#94a3b8;font-size:11px;line-height:1.5">ShopMyCart · Happy shopping</div>
      </td></tr>
    </table>
  `;

  try {
    if (emailProvider === 'gmail') {
      const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: googleOAuthClientId,
          client_secret: googleOAuthClientSecret,
          refresh_token: googleOAuthRefreshToken,
          grant_type: 'refresh_token'
        })
      });

      if (!tokenResponse.ok) {
        const providerError = await tokenResponse.text();
        console.error('Google OAuth token request failed:', tokenResponse.status, providerError);
        releaseRateLimit();
        return res.status(502).json({ error: 'Gmail authorization failed. Check the server-side Google OAuth settings.' });
      }

      const { access_token: accessToken } = await tokenResponse.json();
      const boundary = `shopmycart_${randomUUID()}`;
      const encodeMimePart = (value) => Buffer.from(value, 'utf8').toString('base64').replace(/.{1,76}/g, '$&\r\n');
      const mimeMessage = [
        `From: ShopMyCart <${gmailUser}>`,
        `To: ${email}`,
        `Subject: ${subject}`,
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        `--${boundary}`,
        'Content-Type: text/plain; charset="UTF-8"',
        'Content-Transfer-Encoding: base64',
        '',
        encodeMimePart(plainText),
        `--${boundary}`,
        'Content-Type: text/html; charset="UTF-8"',
        'Content-Transfer-Encoding: base64',
        '',
        encodeMimePart(html),
        `--${boundary}--`,
        ''
      ].join('\r\n');

      const gmailResponse = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ raw: Buffer.from(mimeMessage, 'utf8').toString('base64url') })
      });

      if (!gmailResponse.ok) {
        const providerError = await gmailResponse.text();
        console.error('Gmail API newsletter email failed:', gmailResponse.status, providerError);
        releaseRateLimit();
        return res.status(502).json({ error: 'Gmail could not send the offer email. Check the Google OAuth setup and try again.' });
      }

      return res.status(200).json({ message: 'Your welcome offer email has been sent.' });
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': idempotencyKey
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [email],
        subject,
        text: plainText,
        html
      })
    });

    if (!response.ok) {
      const providerError = await response.text();
      console.error('Resend newsletter email failed:', response.status, providerError);
      releaseRateLimit();
      const message = response.status === 403
        ? 'Resend rejected the sender. Verify a domain in Resend and use an address from that domain in RESEND_FROM_EMAIL.'
        : 'We could not send the offer email. Please try again later.';
      return res.status(502).json({ error: message });
    }

    return res.status(200).json({ message: 'Your welcome offer email has been sent.' });
  } catch (error) {
    console.error('Newsletter email request failed:', error);
    releaseRateLimit();
    return res.status(502).json({ error: 'We could not reach the email service. Please try again later.' });
  }
}
