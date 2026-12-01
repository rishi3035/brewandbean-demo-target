// Brew & Bean front-end (DEMO TARGET — intentionally weak, fictional business)
var CONFIG = { apiBase: "http://api.brewandbean.example" };

// jQuery 1.12.4 html() sink with user input (reflected DOM XSS pattern)
$("#q").on("keyup", function () {
  $("#results").html("Results for <b>" + $(this).val() + "</b>");
});

// cookie set from JS without Secure / HttpOnly / SameSite
document.cookie = "cart=demo-cart-123; path=/";
//# sourceMappingURL=main.js.map
