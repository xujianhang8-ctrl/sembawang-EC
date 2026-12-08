/*
 * Site settings. Fill these in before running ads. See README.md.
 */
window.SITE_CONFIG = {
  // WhatsApp number in international format, digits only.
  whatsapp: "6597317111",

  // Where the lead form posts. Leave "" to fall back to WhatsApp only.
  // Works with a Google Apps Script web app (see README) or Formspree
  // (e.g. "https://formspree.io/f/xxxxxxx").
  formEndpoint: "",

  // Google tag IDs. Leave "" to disable.
  ga4Id: "",            // e.g. "G-XXXXXXXXXX"
  googleAdsId: "",      // e.g. "AW-123456789"

  // Google Ads conversion labels (Goals > Conversions > tag setup).
  // Each is the part after the slash in "AW-123456789/AbCdEfGh".
  conversionLabels: {
    lead: "",           // form submitted (fires on thank-you.html)
    whatsapp: ""        // WhatsApp button clicked
  },
  leadValueSGD: 50,     // optional value attached to a lead conversion

  // CEA requires these on property ads in Singapore.
  ceaReg: "CEA Reg. No. R0XXXXXX",
  agency: "Agency Name",
  agencyLicence: "Licence No. L3XXXXXX"
};
