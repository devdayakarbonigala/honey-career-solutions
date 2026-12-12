/* Edit these details once; every page updates. Leave a value empty to hide it. */
var HCS = {
  phone: "+91 95738 02013",
  whatsapp: "919573802013",
  email: "Honeycareersolutions@gmail.com",
  address: "Hyderabad, Telangana",
  hours: ""
};
document.addEventListener("DOMContentLoaded", function () {
  var t = document.querySelector(".menu"), n = document.querySelector("nav");
  if (t) t.addEventListener("click", function () { n.classList.toggle("open"); });
  document.querySelectorAll("[data-fill]").forEach(function (el) {
    var k = el.getAttribute("data-fill"), v = HCS[k];
    if (!v) { var h = el.closest("[data-hide]"); (h || el).style.display = "none"; return; }
    el.textContent = v;
    if (k === "phone") el.href = "tel:" + v.replace(/\s/g, "");
    if (k === "email") el.href = "mailto:" + v;
  });
  var fab = document.querySelector(".fab");
  if (fab) {
    var wa = fab.querySelector(".wa"), ph = fab.querySelector(".ph"), ml = fab.querySelector(".ml");
    if (HCS.whatsapp) wa.href = "https://wa.me/" + HCS.whatsapp + "?text=" + encodeURIComponent("Hello, I would like to know more about your career services."); else wa.style.display = "none";
    if (HCS.phone) ph.href = "tel:" + HCS.phone.replace(/\s/g, ""); else ph.style.display = "none";
    if (HCS.email) ml.href = "mailto:" + HCS.email; else ml.style.display = "none";
  }
  var f = document.getElementById("enq");
  if (f) f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!HCS.email) { alert("Email is not set up yet. Please call or message us on WhatsApp."); return; }
    var d = new FormData(f);
    var body = "Name: " + d.get("name") + "\nPhone: " + d.get("phone") + "\nI am a: " + d.get("who") + "\nInterested in: " + d.get("topic") + "\n\n" + d.get("msg");
    location.href = "mailto:" + HCS.email + "?subject=" + encodeURIComponent("Enquiry from website: " + d.get("topic")) + "&body=" + encodeURIComponent(body);
  });
});
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", function () {
  var rm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".anim").forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/), d = 0;
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true"><i style="--d:' + (d++) + '">' + w + '</i></span> '; }).join("");
  });
  var items = document.querySelectorAll(".anim, .fade");
  if (rm || !("IntersectionObserver" in window)) { items.forEach(function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.2 });
  items.forEach(function (e) { io.observe(e); });
});
