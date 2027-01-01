const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const UPSTREAM_TRACKING_BASE = 'https://securelte.cc/api/shipments/tracking/';
const UPSTREAM_VAULT_BASE = 'https://securelte.cc/api/vaults/verify/';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function proxyJsonGet(targetUrl, res, fallbackErrorMsg) {
  const proxyReq = https.get(
    targetUrl,
    {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'ExpressGenieLogistics/1.0',
      },
      timeout: 10000,
    },
    (upstreamRes) => {
      let body = '';
      upstreamRes.setEncoding('utf8');
      upstreamRes.on('data', (chunk) => {
        body += chunk;
      });
      upstreamRes.on('end', () => {
        res.writeHead(upstreamRes.statusCode || 200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
        });
        res.end(body);
      });
    }
  );

  proxyReq.on('timeout', () => {
    proxyReq.destroy();
    res.writeHead(504, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ success: false, message: 'Service timed out.' }));
  });

  proxyReq.on('error', () => {
    res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ success: false, message: fallbackErrorMsg }));
  });
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // Live Shipment Tracking proxy fallback for local dev
  const trackingPrefix = '/api/shipments/tracking/';
  if (urlPath.startsWith(trackingPrefix)) {
    const code = decodeURIComponent(urlPath.slice(trackingPrefix.length)).trim();
    if (!code) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ data: { success: false, message: 'Tracking number is required.' } }));
      return;
    }
    proxyJsonGet(UPSTREAM_TRACKING_BASE + encodeURIComponent(code), res, 'Unable to reach tracking server.');
    return;
  }

  // Live Vault Verification proxy fallback for local dev
  const vaultPrefix = '/api/vaults/verify/';
  if (urlPath.startsWith(vaultPrefix)) {
    const ref = decodeURIComponent(urlPath.slice(vaultPrefix.length)).trim();
    if (!ref) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, message: 'Vault reference number is required.' }));
      return;
    }
    proxyJsonGet(UPSTREAM_VAULT_BASE + encodeURIComponent(ref), res, 'Unable to reach vault verification server.');
    return;
  }

  let requestedPath = urlPath === '/' ? 'index.html' : urlPath;
  if (requestedPath === '/vault-services' || requestedPath === '/vault-services/') {
    requestedPath = 'vault-services.html';
  }

  let filePath = path.join(ROOT, requestedPath);

  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(ROOT, 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    });
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Express Genie Logistics running at http://localhost:${PORT}`);
});
