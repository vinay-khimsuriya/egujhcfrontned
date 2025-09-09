$(document).ready(function () {
  const authToken = sessionStorage.getItem("authToken");
  const authUser = JSON.parse(sessionStorage.getItem("authUser"));

  if (!authToken || !authUser) {
    window.location.href = "login.html";
    return;
  }

  if (authUser.designation === "customer") {
    $("#sidebarTitle").text("Live Chat Support");
    $("#sidebarContent").html(`
      <p>Available Support: <span id="availableSupport">0</span></p>
      <button id="requestChatBtn" class="btn btn-primary w-100 mb-3" disabled>
        Request Live Chat
      </button>
      <div id="requestStatus"></div>
    `);

    function renderRequestUI(request) {
      $("#requestChatBtn").prop("disabled", true);
      $("#requestStatus").html(`
        <div class="alert alert-info">
          Request Status: <strong>${request.status}</strong><br>
          <button id="cancelRequestBtn" class="btn btn-sm btn-danger mt-2">Cancel Request</button>
        </div>
      `);
    }

    async function fetchAvailableSupport() {
      try {
        const res = await $.get("http://localhost:8080/support/available/count");
        $("#availableSupport").text(res.count);

        // Check if customer already has an active request
        const existingRequest = await $.get(`http://localhost:8080/requests/customer/${authUser.id}`);
        if (existingRequest && existingRequest.active) {
          renderRequestUI(existingRequest);
        } else {
          $("#requestChatBtn").prop("disabled", res.count === 0);
          $("#requestStatus").html("");
        }
      } catch (err) {
        console.error(err);
      }
    }

    async function fetchMyRequest() {
      try {
        const res = await $.get(`http://localhost:8080/requests/customer/${authUser.id}`);
        if (res && res.active) {
          renderRequestUI(res);
        }
      } catch (err) {
        console.error(err);
      }
    }

    $(document).on("click", "#requestChatBtn", async function () {
      try {
        const res = await $.post("http://localhost:8080/requests", {
          customerId: authUser.id,
        });

        if (res && res.active) {
          renderRequestUI(res);
        }
      } catch (err) {
        console.error(err);
      }
    });

    $(document).on("click", "#cancelRequestBtn", async function () {
      try {
        await $.ajax({
          url: `http://localhost:8080/requests/cancel/${authUser.id}`,
          method: "PUT",
        });
        $("#requestStatus").html("");
        fetchAvailableSupport(); // refresh availability and button
      } catch (err) {
        console.error(err);
      }
    });

    // Initial fetch
    fetchAvailableSupport();
    fetchMyRequest();

    // Live refresh every 3 seconds
    setInterval(fetchAvailableSupport, 3000);
  }

  else if (authUser.designation === "support") {
    $("#sidebarTitle").text("Customer Requests");

    async function fetchCustomerRequests() {
      try {
        const res = await $.get("http://localhost:8080/requests/pending");
        $("#sidebarContent").empty();
        if (!res.length) {
          $("#sidebarContent").html("<p class='text-muted'>No requests</p>");
        }
        res.forEach((r) => {
          $("#sidebarContent").append(`
            <div class="sidebar-item border p-2 mb-2" data-id="${r.customerId}" data-name="${r.customerName}">
              <strong>${r.customerName}</strong><br>
              <small>Status: ${r.status}</small>
            </div>
          `);
        });
      } catch (err) {
        console.error(err);
      }
    }

    fetchCustomerRequests();
    setInterval(fetchCustomerRequests, 5000);
  }

  $(document).on("click", ".sidebar-item", function () {
    const userName = $(this).data("name");
    $("#chatUserName").text(userName);
    $("#chatUserStatus").text("online");
    $("#chatArea").html("");
    $("#messageInput, #sendMessage").prop("disabled", false);
  });

  $("#sendMessage").click(function () {
    const msg = $("#messageInput").val().trim();
    if (!msg) return;

    const role = authUser.designation;
    $("#chatArea").append(`<div class="message ${role}">${msg}</div>`);
    $("#chatArea").scrollTop($("#chatArea")[0].scrollHeight);
    $("#messageInput").val("");
  });
});
