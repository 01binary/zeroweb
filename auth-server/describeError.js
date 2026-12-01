// Summarize an error for logging without request/response bodies.
// HTTP client errors (axios, oauth) carry the original request, which can
// include OAuth access tokens or secrets: never log those.
exports.describeError = (error) => {
  if (!error) return error;
  if (typeof error !== 'object') return String(error);

  return {
    message: error.message,
    code: error.code,
    status: error.response?.status ?? error.statusCode,
  };
};
