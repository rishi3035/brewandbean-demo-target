// Brew & Bean front-end (DEMO TARGET — intentionally insecure, all keys are fake placeholders)
var CONFIG = {
  apiBase: "http://api.brewandbean.example",
  // hardcoded credentials in client bundle (fake demo values)
  firebaseApiKey: "AIzaDEMO-not-a-real-key-brewandbean-0000",
  stripeSecret: "sk_test_DEMO_NOT_REAL_brewandbean_000000000000",
  adminPassword: "admin123"
};

// DOM XSS: reads from URL hash and writes raw HTML
var name = decodeURIComponent(location.hash.slice(1));
if (name) {
  document.getElementById("welcome").innerHTML = "Welcome back, " + name + "!";
}

// unsafe eval of query param
var params = new URLSearchParams(location.search);
if (params.get("promo")) {
  eval("var promo = '" + params.get("promo") + "'");
}

// jQuery 1.12.4 html() sink with user input
$("#q").on("keyup", function () {
  $("#results").html("Results for <b>" + $(this).val() + "</b>");
});

// postMessage wildcard listener
window.addEventListener("message", function (e) {
  document.getElementById("results").innerHTML = e.data;
});
window.parent.postMessage({ token: localStorage.getItem("session") }, "*");

// insecure cookie set from JS
document.cookie = "session=demo-session-123; path=/";
//# sourceMappingURL=app.js.map
