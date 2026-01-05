import { httpRequestCounter, httpRequestDuration, apiErrorCounter } from '../utils/metrics.js';

export const metricsMiddleware = (req, res, next) => {
  const start = Date.now();

  // Intercept response finish
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000; // Convert to seconds
    const route = req.route?.path || req.path;
    const statusCode = res.statusCode;

    // Record metrics
    httpRequestCounter.labels(req.method, route, statusCode).inc();
    httpRequestDuration.labels(req.method, route, statusCode).observe(duration);

    // Log errors
    if (statusCode >= 400) {
      apiErrorCounter.labels(`http_${statusCode}`, route).inc();
    }
  });

  next();
};

export default metricsMiddleware;
