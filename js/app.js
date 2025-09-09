$(document).ready(function () {


  async function apiCall(url, method, data) {
    return new Promise((resolve, reject) => {
      $.ajax({
        url,
        method,
        contentType: "application/json",
        data: JSON.stringify(data),
        success: function (res) {
          window.handleApiResponse(res);

          // Store token + user data after login
          if (url.includes("/login") && res.data) {
            console.log("Login response:", res.data);
            window.TokenManager.setAuthData(res.data);

            console.log("Token stored:", window.TokenManager.getToken());
            console.log("User stored:", window.TokenManager.getUser());

            // Redirect after login
            redirectAfterLogin();
          }

          resolve(res);
        },
        error: function (xhr) {
          window.handleAjaxError(xhr);
          reject(xhr);
        }
      });
    });
  }

 
  function redirectAfterLogin() {
    const user = window.TokenManager.getUser();
    if (!user) return;

    if (user.designation === "customer") {
      window.location.href = "../chat.html"; 
``    } else if (user.designation === "support") {
      window.location.href = "../chat.html"; 
    } else {
      window.location.href = "index.html"; 
    }
  }

  
  $('#customerLoginForm').submit(async function (e) {
    e.preventDefault();
    const data = {
      email: $('#c_email').val(),
      password: $('#c_password').val()
    };
    try {
      await apiCall('http://localhost:8080/customer/login', 'POST', data);
      this.reset();
    } catch (_) {}
  });

  $('#supportLoginForm').submit(async function (e) {
    e.preventDefault();
    const data = {
        email: $('#s_email').val(),
        password: $('#s_password').val()
    };
    try {
        const res = await apiCall('http://localhost:8080/support/login', 'POST', data);
        this.reset();
        // after login, redirect to dashboard
        window.location.href = "../chat.html";
    } catch (_) {}
});


  $('#customerRegisterForm').submit(async function (e) {
    e.preventDefault();
    const data = {
      name: $('#c_name').val(),
      email: $('#c_email').val(),
      mobileNumber: $('#c_mobileNumber').val(),
      age: $('#c_age').val(),
      designation: 'customer',
      sex: $('#c_sex').val(),
      password: $('#c_password').val()
    };
    try {
      await apiCall('http://localhost:8080/customer/register', 'POST', data);
      this.reset();
      // redirect to login after registration
      window.location.href = "login.html";
    } catch (_) {}
  });

$('#supportRegisterForm').submit(async function (e) {
    e.preventDefault();
    const data = {
        name: $('#s_name').val(),
        email: $('#s_email').val(),
        designation: 'support',
        // status and isAvailable removed → backend defaults to false
        password: $('#s_password').val()
    };
    try {
        await apiCall('http://localhost:8080/support/register', 'POST', data);
        this.reset();
        window.location.href = "login.html";
    } catch (_) {}
});

  $('.toggle-password').click(function () {
    const input = $(this).siblings('input');
    const type = input.attr('type') === 'password' ? 'text' : 'password';
    input.attr('type', type);
    $(this).toggleClass('fa-eye fa-eye-slash');
  });

});
