
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicRoot = path.resolve(__dirname, 'public');
const port = Number(process.env.PORT || 5173);

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.ics': 'text/calendar; charset=utf-8'
};

// Prevent browser and proxy caching during development.
const noCacheHeaders = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
  'Pragma': 'no-cache',
  'Expires': '0'
};

function sendFile(req, res, filePath, stat) {
  const ext = path.extname(filePath).toLowerCase();

  const headers = {
    ...noCacheHeaders,
    'Content-Type': mime[ext] || 'application/octet-stream',
    'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff'
  };

  // Support video and audio streaming.
  const range = req.headers.range;

  if (range && /^(bytes=\d*-\d*)$/.test(range)) {
    const [startText, endText] = range.replace('bytes=', '').split('-');

    const start = startText
      ? Number(startText)
      : Math.max(0, stat.size - Number(endText));

    const end = endText && startText
      ? Math.min(Number(endText), stat.size - 1)
      : stat.size - 1;

    if (
      !Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end) ||
      start < 0 ||
      start >= stat.size ||
      end < start
    ) {
      res.writeHead(416, {
        ...headers,
        'Content-Range': `bytes */${stat.size}`
      });
      return res.end();
    }

    headers['Content-Range'] = `bytes ${start}-${end}/${stat.size}`;
    headers['Content-Length'] = end - start + 1;

    res.writeHead(206, headers);

    if (req.method === 'HEAD') return res.end();

    return fs.createReadStream(filePath, {
      start,
      end
    }).pipe(res);
  }

  headers['Content-Length'] = stat.size;

  res.writeHead(200, headers);

  if (req.method === 'HEAD') return res.end();

  return fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  if (!['GET', 'HEAD'].includes(req.method || '')) {
    res.writeHead(405, {
      ...noCacheHeaders,
      Allow: 'GET, HEAD'
    });

    return res.end('Method Not Allowed');
  }

  let pathname;

  try {
    pathname = decodeURIComponent(
      new URL(req.url || '/', 'http://localhost').pathname
    );
  } catch {
    res.writeHead(400, noCacheHeaders);
    return res.end('Bad Request');
  }

  if (pathname === '/') {
    pathname = '/index.html';
  }

  const filePath = path.resolve(publicRoot, `.${pathname}`);

  // Prevent access outside the public directory.
  if (
    filePath !== publicRoot &&
    !filePath.startsWith(publicRoot + path.sep)
  ) {
    res.writeHead(403, noCacheHeaders);
    return res.end('Forbidden');
  }

  fs.stat(filePath, (statError, stat) => {
    if (statError || !stat.isFile()) {
      if (!path.extname(pathname)) {
        const fallback = path.join(publicRoot, 'index.html');

        return fs.stat(fallback, (fallbackError, fallbackStat) => {
          if (fallbackError || !fallbackStat.isFile()) {
            res.writeHead(404, noCacheHeaders);
            return res.end('Not Found');
          }

          return sendFile(req, res, fallback, fallbackStat);
        });
      }

      res.writeHead(404, {
        ...noCacheHeaders,
        'Content-Type': 'text/plain; charset=utf-8'
      });

      return res.end('Not Found');
    }

    return sendFile(req, res, filePath, stat);
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`AASHRAYA running at http://localhost:${port}`);
  console.log('Browser caching is disabled.');
  console.log('JavaScript, CSS and content changes will be served fresh.');
});
