import crypto from 'crypto';

export function loggingMiddleware(req, res, next) {
  const requestId = req.headers['x-request-id'] || crypto.randomUUID();
  req.requestId = requestId;
  res.setHeader('X-Request-ID', requestId);

  const startTime = Date.now();
  console.log(`IN  ${req.method} ${req.originalUrl} request-id=${requestId}`);

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(
      `OUT ${req.method} ${req.originalUrl} status=${res.statusCode} duration=${duration}ms request-id=${requestId}`
    );
  });

  next();
}