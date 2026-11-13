import { createHash } from 'node:crypto';

const recentRequests = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;

export default async function handler(req, res, env = process.env) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const apiKey = env.RESEND_API_KEY;
  const fromEmail = env.RESEND_FROM_EMAIL;
  if (!apiKey || !fromEmail) {
    return res.status(503).json({ error: 'Newsletter email is not configured yet.' });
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

  const idempotencyKey = createHash('sha256')
    .update(`shopmycart-welcome20:${email.toLowerCase()}`)
    .digest('hex');

  try {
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
        subject: 'Your ShopMyCart 20% welcome offer',
        text: 'Thanks for joining ShopMyCart. Use code WELCOME20 at checkout for 20% off your next order.',
        html: '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#1e293b"><h1 style="color:#ea580c">Your 20% welcome offer is here!</h1><p>Thanks for joining ShopMyCart.</p><p>Use this code at checkout for 20% off your next order:</p><p style="display:inline-block;padding:12px 20px;background:#fff7ed;border:1px dashed #f97316;border-radius:8px;font-size:22px;font-weight:bold;letter-spacing:2px">WELCOME20</p><p>Enter the code in the coupon field at checkout. Happy shopping!</p></div>'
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
