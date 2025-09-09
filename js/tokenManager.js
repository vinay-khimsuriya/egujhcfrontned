// tokenManager.js

const TOKEN_KEY = "authToken";
const USER_KEY = "authUser";

// Save login data (token + user info)
function setAuthData(data) {
  if (!data?.token) {
    console.error("No token found in login response!", data);
    return;
  }

  // Store token
  sessionStorage.setItem(TOKEN_KEY, data.token);

  // Store user info (customer or support)
  const user = data.customer || data.support || null;
  if (user) {
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  console.log("TokenManager: Token and user saved successfully");
}

function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

function getUser() {
  const user = sessionStorage.getItem(USER_KEY);
  return user ? JSON.parse(user) : null;
}

function clearAuth() {
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

// API call with Authorization header
function authorizedApiCall(url, method, data = null) {
  const token = getToken();
  if (!token) {
    return Promise.reject("No token found. Please login again.");
  }

  return new Promise((resolve, reject) => {
    $.ajax({
      url,
      method,
      contentType: "application/json",
      headers: {
        "Authorization": `Bearer ${token}`
      },
      data: data ? JSON.stringify(data) : null,
      success: (res) => {
        window.handleApiResponse(res);
        resolve(res);
      },
      error: (xhr) => {
        window.handleAjaxError(xhr);
        reject(xhr);
      }
    });
  });
}

window.TokenManager = { setAuthData, getToken, getUser, clearAuth, authorizedApiCall };
