# Sembawang Road EC: Google Ads landing page

A one-page, static landing page built from the *Sembawang Road EC Buyer Info Kit*, set up for Google Search ads: lead form above the fold, WhatsApp buttons, a sticky mobile call-to-action bar, conversion tracking and a thank-you page.

| File | What it is |
|---|---|
| `index.html` | The landing page |
| `thank-you.html` | Where the form sends people; fires the lead conversion |
| `privacy.html` | PDPA privacy policy (Google Ads needs one for lead forms) |
| `assets/config.js` | **The only file you need to edit**: WhatsApp, form endpoint, Google tag IDs, CEA details |
| `assets/tracking.js` | Loads the Google tag, keeps gclid/UTM for each lead |
| `assets/main.js` | Form, WhatsApp links, floor plan tabs |
| `ADS.md` | Campaign kit: keywords, negatives, ad copy, sitelinks, bidding |

## 1. Fill in `assets/config.js`

- `ceaReg`, `agency`, `agencyLicence`: required by CEA on property ads.
- `googleAdsId` (`AW-…`) and `conversionLabels.lead` / `conversionLabels.whatsapp`: in Google Ads go to **Goals → Conversions → New conversion action → Website**, create "Lead form" and "WhatsApp click", choose *Set up manually with code*, and copy the ID and label from the `send_to: 'AW-123/abc'` line.
- `ga4Id` (`G-…`): optional, for Google Analytics.
- `formEndpoint`: see below.

## 2. Send leads to a Google Sheet (free)

1. Make a Google Sheet. **Extensions → Apps Script**, paste this, save:

```js
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var d = JSON.parse(e.postData.contents);
  var cols = ["submitted_at","name","phone","email","unit_type","buyer_profile","consent",
              "gclid","utm_source","utm_medium","utm_campaign","utm_term","utm_content","page"];
  if (sheet.getLastRow() === 0) sheet.appendRow(cols);
  sheet.appendRow(cols.map(function (k) { return d[k] || ""; }));
  MailApp.sendEmail(Session.getActiveUser().getEmail(), "New EC lead: " + d.name,
    d.name + "\n" + d.phone + "\n" + d.email + "\n" + (d.unit_type || "") + "\n" + (d.utm_term || ""));
  return ContentService.createTextOutput("ok");
}
```

2. **Deploy → New deployment → Web app**, *Execute as: Me*, *Who has access: Anyone*. Copy the `https://script.google.com/macros/s/…/exec` URL into `formEndpoint`.

Formspree also works: paste its `https://formspree.io/f/…` URL instead.

With `formEndpoint` empty, or if the post fails, the thank-you page asks the person to send their details on WhatsApp, so no lead is lost.

## 3. Publish

It's plain HTML, so any static host works. The quickest:

- **Netlify / Cloudflare Pages**: connect this GitHub repo, no build command, publish directory `/`. Then add your domain (e.g. `sembawang.ec.sg`) in the host's domain settings.
- **GitHub Pages**: repo Settings → Pages → deploy from branch.

If your domain is not `sembawang.ec.sg`, change the `canonical` link in `index.html` and the URLs in `ADS.md`.

## 4. Test before spending

1. Open the live page with `?gclid=test` on the end, submit the form, and check the row appears in your Sheet with `gclid = test`.
2. In Google Ads, **Goals → Conversions** should show the tag as *Recording conversions* within a few hours. Google Tag Assistant (tagassistant.google.com) shows it straight away.
3. Check the page on your phone: the green/rust bar at the bottom should stay visible.

## Content notes

All figures are from the buyer info kit (sources are cited under each section). Prices are estimates and the floor plans are samples from Signature at Yishun; the page labels both. Update the page when the developer releases the official name, plans and prices.

The location photos were cropped from the kit; the Canberra MRT photo is credited to Land Transport Guru. Make sure you have the right to use each photo in paid ads, or swap in your own.
