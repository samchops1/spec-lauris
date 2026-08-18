(function () {
  var btn = document.querySelector(".nav-toggle");
  var nav = document.querySelector("nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
function sendInquiry(e) {
  e.preventDefault();
  var f = e.target;
  var body = ["Name: " + (f.name.value||"").trim(), "Phone: " + (f.phone.value||"").trim(), "", (f.note.value||"").trim()].join("\n");
  window.location.href = "mailto:Lauriscleaning208@gmail.com?subject=" + encodeURIComponent("Cleaning estimate from " + (f.name.value||"website")) + "&body=" + encodeURIComponent(body);
}
