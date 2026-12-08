(function () {
  var c = window.SITE_CONFIG || {};

  // Footer licence details from config.
  document.querySelectorAll("[data-cfg]").forEach(function (el) { el.textContent = c[el.dataset.cfg] || ""; });
  document.querySelectorAll(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  function waLink(msg) {
    return "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(msg || "");
  }

  // WhatsApp buttons.
  document.querySelectorAll(".js-wa").forEach(function (a) {
    a.href = waLink(a.dataset.msg);
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", function () { window.trackConversion && trackConversion("whatsapp"); });
  });

  // Floor plan tabs.
  var tabs = document.querySelectorAll("[data-tab]");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.setAttribute("aria-selected", x === t ? "true" : "false"); });
      document.querySelectorAll("[data-panel]").forEach(function (p) { p.hidden = p.dataset.panel !== t.dataset.tab; });
    });
  });

  // Lead form.
  document.querySelectorAll(".lead-form").forEach(function (form) {
    var msg = form.querySelector(".form-msg");
    var btn = form.querySelector("button[type=submit]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      var phone = form.phone.value.replace(/\D/g, "").replace(/^65(?=\d{8}$)/, "");
      form.phone.value = phone;
      if (!form.checkValidity()) {
        var bad = form.querySelector(":invalid");
        msg.textContent = bad && bad.name === "phone" ? "Please enter an 8-digit Singapore mobile number."
          : bad && bad.name === "consent" ? "Please tick the consent box so I can send you the kit."
          : "Please fill in your name, mobile and email.";
        if (bad) bad.focus();
        return;
      }

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      try {
        var a = JSON.parse(localStorage.getItem("attrib") || "{}");
        Object.keys(a).forEach(function (k) { if (k !== "_ts") data[k] = a[k]; });
      } catch (err) {}
      data.page = location.href.split("?")[0];
      data.submitted_at = new Date().toISOString();

      // Stash hashed-ready user data for enhanced conversions on the thank-you page.
      try { sessionStorage.setItem("lead", JSON.stringify({ email: data.email, phone: "+65" + phone })); } catch (err) {}

      var waText = "Hi Andy, I'd like the Sembawang Road EC buyer's kit.\nName: " + data.name +
        "\nMobile: " + phone + "\nEmail: " + data.email +
        (data.unit_type ? "\nInterested in: " + data.unit_type : "") +
        (data.buyer_profile ? "\nI am a: " + data.buyer_profile : "");

      if (!c.formEndpoint) {
        location.href = "thank-you.html?wa=" + encodeURIComponent(waText);
        return;
      }

      btn.disabled = true;
      btn.textContent = "Sending…";
      // Apps Script can't answer CORS preflights, so send it as a simple no-cors request.
      var isAppsScript = /script\.google\.com/.test(c.formEndpoint);
      fetch(c.formEndpoint, isAppsScript ? {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
      } : {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok && r.type !== "opaque") throw new Error(r.status);
        location.href = "thank-you.html";
      }).catch(function () {
        // Don't lose the lead: hand over to WhatsApp instead.
        location.href = "thank-you.html?wa=" + encodeURIComponent(waText);
      });
    });
  });
})();
