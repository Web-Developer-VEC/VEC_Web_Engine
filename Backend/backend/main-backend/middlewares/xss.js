const sanitizeHtml = require('sanitize-html');

function sanitizeObject(obj) {
  if (typeof obj !== 'object' || obj === null) return obj;

  for (let key in obj) {
    if (typeof obj[key] === 'string') {
      obj[key] = sanitizeHtml(obj[key].trim());
    } else if (typeof obj[key] === 'object') {
      obj[key] = sanitizeObject(obj[key]); // Recursive sanitization
    }
  }

  return obj;
}

module.exports = function xssSanitizer(req, res, next) {
  if (req.body) {
    req.body = sanitizeObject(req.body);
  }

  // Express 5 reparses query on each read. Keep the sanitized result for downstream middleware.
  Object.defineProperty(req, 'query', {
    value: sanitizeObject(req.query),
    configurable: true,
    enumerable: true,
    writable: true,
  });

  if (req.params) {
    req.params = sanitizeObject(req.params);
  }

  next();
};
