async function apiCall(url, method, data) {
  return new Promise((resolve, reject) => {
    $.ajax({
      url,
      method,
      contentType: "application/json",
      data: data ? JSON.stringify(data) : null,
      success: function (res) {
        resolve(res);
      },
      error: function (xhr) {
        console.error("API Error:", xhr);
        reject(xhr);
      }
    });
  });
}
