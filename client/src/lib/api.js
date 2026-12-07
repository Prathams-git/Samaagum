/**
 * Error class carrying HTTP status and Zod field errors from the API.
 */
export class ApiError extends Error {
  constructor(message, { status = 0, fieldErrors = {} } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const STATUS_MESSAGES = {
  401: 'Invalid email or password',
  403: 'Account is suspended',
  429: 'Too many attempts, try again in a few minutes',
};

/**
 * Calls the Fastify API via the Vite /api proxy with httpOnly cookies included.
 */
export async function apiRequest(path, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  let response;
  try {
    response = await fetch(path, {
      ...options,
      headers,
      credentials: 'include',
    });
  } catch {
    throw new ApiError('Could not reach the server. Please try again.');
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 400) {
      const fieldErrors = data?.details || {};
      const hasFieldErrors = Object.keys(fieldErrors).length > 0;
      const message = hasFieldErrors
        ? 'Please check the highlighted fields.'
        : data?.error || 'Invalid request.';
      throw new ApiError(message, { status: 400, fieldErrors });
    }

    const message =
      STATUS_MESSAGES[response.status] ||
      data?.error ||
      data?.message ||
      'Something went wrong. Please try again.';

    throw new ApiError(message, { status: response.status });
  }

  return data;
}
