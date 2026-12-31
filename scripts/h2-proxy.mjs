/* Puts HTTP/2 and https in front of the local site, the way Vercel serves it, so the speed check measures what visitors get.
   A plain `next start` speaks HTTP/1.1: six files at a time, each with its own connection. Needs key.pem and cert.pem. */
import { createSecureServer } from 'node:http2';
import { request, Agent } from 'node:http';
import { readFileSync } from 'node:fs';

const port = Number(process.env.PORT || 3000); const agent = new Agent({ keepAlive: true, maxSockets: 100 }); const NOT_H2 = /^(connection|keep-alive|transfer-encoding|upgrade|proxy-connection)$/i;
createSecureServer({ key: readFileSync('key.pem'), cert: readFileSync('cert.pem'), allowHTTP1: true }, (req, res) => {
  const headers = Object.fromEntries(Object.entries(req.headers).filter(([k]) => !k.startsWith(':'))); headers.host = `127.0.0.1:${port}`; headers['x-forwarded-proto'] = 'https';
  const up = request({ host: '127.0.0.1', port, path: req.url, method: req.method, headers, agent }, (r) => {
    res.writeHead(r.statusCode, Object.fromEntries(Object.entries(r.headers).filter(([k]) => !NOT_H2.test(k)))); r.pipe(res);
  });
  up.on('error', () => { try { res.writeHead(502); res.end(); } catch {} }); req.pipe(up);
}).listen(3443, () => console.log('https://localhost:3443'));
