/* Loads the Google tag (GA4 + Google Ads) when IDs are set in config.js,
 * and keeps click IDs / UTM parameters so they are sent with each lead. */
(function () {
  var c = window.SITE_CONFIG || {};
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };

  var primary = c.googleAdsId || c.ga4Id;
  if (primary) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(primary);
    document.head.appendChild(s);
    gtag("js", new Date());
    if (c.ga4Id) gtag("config", c.ga4Id);
    if (c.googleAdsId) gtag("config", c.googleAdsId, { allow_enhanced_conversions: true });
  }

  // Persist attribution for 90 days.
  try {
    var keys = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
    var q = new URLSearchParams(location.search);
    var stored = JSON.parse(localStorage.getItem("attrib") || "{}");
    var found = false;
    keys.forEach(function (k) { if (q.get(k)) { stored[k] = q.get(k); found = true; } });
    if (found) { stored._ts = Date.now(); localStorage.setItem("attrib", JSON.stringify(stored)); }
    if (stored._ts && Date.now() - stored._ts > 90 * 864e5) localStorage.removeItem("attrib");
  } catch (e) {}

  window.trackConversion = function (kind, extra) {
    var label = c.conversionLabels && c.conversionLabels[kind];
    if (c.googleAdsId && label) {
      gtag("event", "conversion", Object.assign({ send_to: c.googleAdsId + "/" + label }, extra || {}));
    }
    if (c.ga4Id) gtag("event", kind === "lead" ? "generate_lead" : "whatsapp_click", extra || {});
  };
})();
