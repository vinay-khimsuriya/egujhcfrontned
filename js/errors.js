// errors.js
window.errorMessages = {
  200: "OK",
  201: "Created successfully.",
  202: "Accepted.",
  204: "No Content.",

  400: "Bad Request: Please check your input and try again.",
  401: "Unauthorized: Invalid credentials provided.",
  403: "Forbidden: You don’t have permission to access this resource.",
  404: "Not Found: The requested resource could not be found.",
  408: "Request Timeout: The server timed out waiting for the request.",
  409: "Conflict: This record already exists.",
  410: "Gone: The resource is no longer available.",
  413: "Payload Too Large.",
  415: "Unsupported Media Type.",
  422: "Unprocessable Entity: Invalid data format or missing fields.",
  429: "Too Many Requests: Slow down.",

  500: "Server Error: Something went wrong on our side. Please try later.",
  501: "Not Implemented.",
  502: "Bad Gateway.",
  503: "Service Unavailable: Try again later.",
  504: "Gateway Timeout.",
  default: "Something went wrong! Please try again."
};
