const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const careerApplication = require('./api/career-application');

const projectRoot = __dirname;
const port = Number(process.env.PORT) || 3002;
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary'
};

const sendJson = (res, status, data) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
};

const readJsonBody = req => new Promise((resolve, reject) => {
  let body = '';
  req.setEncoding('utf8');
  req.on('data', chunk => {
    body += chunk;
    if (body.length > 64 * 1024) reject(new Error('request_too_large'));
  });
  req.on('end', () => {
    try { resolve(body ? JSON.parse(body) : {}); } catch (_) { reject(new Error('invalid_json')); }
  });
  req.on('error', reject);
});

const serveStaticFile = (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, `http://${req.headers.host}`).pathname);
  const relativePath = pathname === '/' ? 'Career/Career.html' : pathname.replace(/^\/+/, '');
  const resolvedPath = path.resolve(projectRoot, relativePath);
  const relativeResolvedPath = path.relative(projectRoot, resolvedPath);
  const isHiddenPath = relativeResolvedPath.split(path.sep).some(part => part.startsWith('.'));

  if (relativeResolvedPath.startsWith('..') || path.isAbsolute(relativeResolvedPath) || isHiddenPath) {
    return sendJson(res, 404, { error: 'not_found' });
  }

  fs.stat(resolvedPath, (statError, stat) => {
    if (statError || !stat.isFile()) return sendJson(res, 404, { error: 'not_found' });
    res.writeHead(200, { 'Content-Type': contentTypes[path.extname(resolvedPath).toLowerCase()] || 'application/octet-stream' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(resolvedPath).on('error', () => sendJson(res, 500, { error: 'server_error' })).pipe(res);
  });
};

http.createServer(async (req, res) => {
  if (req.url?.split('?')[0] === '/api/career-application') {
    if (req.method !== 'POST') return sendJson(res, 405, { success: false, error: 'method_not_allowed' });
    try {
      const body = await readJsonBody(req);
      const apiResponse = {
        status(code) { res.statusCode = code; return this; },
        json(payload) { sendJson(res, res.statusCode || 200, payload); }
      };
      return await careerApplication({ method: req.method, body }, apiResponse);
    } catch (error) {
      const isTooLarge = error?.message === 'request_too_large';
      const errorCode = isTooLarge ? 'request_too_large' : error?.message === 'invalid_json' ? 'invalid_json' : 'invalid_request';
      return sendJson(res, isTooLarge ? 413 : 400, { success: false, error: errorCode });
    }
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'method_not_allowed' });
  return serveStaticFile(req, res);
}).listen(port, () => {
  console.log(`Kizora is running at http://localhost:${port}/Career/Career.html`);
});
