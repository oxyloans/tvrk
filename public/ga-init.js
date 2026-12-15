document.querySelectorAll('link[data-async-style="true"]').forEach(function (link) {
  link.media = "all";
});

window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
window.gtag = gtag;
gtag("js", new Date());
gtag("config", "G-NJXNYGP1EZ", {
  send_page_view: false,
});
(function () {
  var loaded = false;
  function loadGtag() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=G-NJXNYGP1EZ";
    document.head.appendChild(s);
  }
  ["pointerdown", "keydown", "scroll", "touchstart"].forEach(function (evt) {
    window.addEventListener(evt, loadGtag, { once: true, passive: true });
  });
  window.addEventListener(
    "load",
    function () {
      window.setTimeout(loadGtag, 8500);
    },
    { once: true }
  );
})();
