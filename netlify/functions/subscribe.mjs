import subscribe from '../../api/subscribe.js';

export default async function handler(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const headers = Object.fromEntries(request.headers.entries());
  const req = {
    method: request.method,
    body,
    headers,
    socket: { remoteAddress: headers['x-nf-client-connection-ip'] }
  };
  const response = {
    statusCode: 200,
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
      return this;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      return Response.json(payload, {
        status: this.statusCode,
        headers: this.headers
      });
    }
  };

  return subscribe(req, response, process.env);
}
