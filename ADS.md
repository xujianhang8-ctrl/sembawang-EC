# Google Ads campaign kit: Sembawang Road EC

Landing page: `https://sembawang.ec.sg/` (this repo). Conversions: the lead form (fires on `thank-you.html`) and WhatsApp clicks.

## Before you launch

1. **CEA details.** Singapore's CEA requires your name, CEA registration number, and your agency's name and licence number on property ads. Fill in `ceaReg`, `agency` and `agencyLicence` in `assets/config.js`. They show in the footer and privacy page.
2. **Don't present as the developer.** The page says it's an independent agent guide. Keep ad copy that way too: no "official site", "developer sales gallery" or "direct developer price". Google suspends ads for this, and CEA rules forbid it.
3. **Estimates are labelled as estimates.** Keep "Est." or "~" on any price in ads until the official price list is out.
4. **Set up tracking** (see README): Google Ads ID, the two conversion labels, and optionally GA4.
5. **Connect the form** to a Google Sheet or Formspree (see README). Without it, leads go to WhatsApp only.

## Campaign setup

| Setting | Value |
|---|---|
| Campaign type | Search |
| Goal | Leads (primary conversion: **Lead form**; secondary: **WhatsApp click**) |
| Networks | Google Search only; untick Display Network |
| Location | Singapore, "Presence: people in or regularly in" |
| Languages | English (add Chinese later with Chinese ad copy) |
| Bidding | Start on **Maximise clicks** with a max CPC cap of about S$4–6 for 2 weeks, then switch to **Maximise conversions** once you have 15+ leads, then **Target CPA** |
| Budget | S$30–60/day to start; scale on the ad group that brings leads cheapest |
| Schedule | All day; review after 2 weeks and trim hours with spend but no leads |
| Ad assets | Sitelinks, callouts, call asset (9731 7111), lead form asset optional |

## Ad groups and keywords

Use phrase match `"…"` and exact match `[…]`. Add broad match only once Target CPA is running.

**1. Project name (highest intent)**
```
[sembawang road ec]
"sembawang road ec"
"sembawang ec"
"sembawang new ec"
"canberra ec"
"ec near canberra mrt"
"sembawang road ec price"
"sembawang road ec launch"
"sembawang road ec floor plan"
"oriental pacific ec"
```

**2. Upcoming / new EC (research stage)**
```
"new ec launch 2026"
"new ec launch 2027"
"upcoming ec singapore"
"upcoming ec launch"
"ec launch singapore"
"executive condo launch"
"new executive condominium"
"ec 5 year mop"
"last ec 5 year mop"
```

**3. North / location**
```
"ec sembawang"
"ec yishun"
"ec woodlands"
"executive condo north singapore"
"new condo sembawang"
"new launch canberra"
```

**4. Upgrader / eligibility**
```
"hdb upgrade to ec"
"ec eligibility"
"ec income ceiling"
"ec deferred payment scheme"
"ec for second timers"
```

**5. Competitor projects (optional, test small)** — bid on project names only; never use their names in ad text.
```
"rivelle tampines"
"coastal cabana ec"
"miltonia close ec"
"wynwood grand ec"
```

### Negative keywords (campaign level)
```
rent
rental
room
jobs
career
hdb bto
resale
sale of balance
tender result
showflat address
forum
reddit
hardwarezone
review
foreclosure
```
Add more weekly from the Search Terms report. Remove `review` if those searches convert.

## Responsive search ad

Use the same ad in each ad group, swapping headline 2 to match the group (e.g. "Upcoming EC Launch 2026" for group 2 — check it is 30 characters or fewer).

### Headlines (max 30 chars)

| # | Headline | Chars |
|---|---|---|
| 1 | Sembawang Road EC | 17 |
| 2 | Sembawang EC Preview | 20 |
| 3 | Register for EC Preview | 23 |
| 4 | Near Canberra MRT ~500m | 23 |
| 5 | Last ECs on 5-Year MOP | 22 |
| 6 | SG's First Low-Rise EC | 22 |
| 7 | Only ~265 Exclusive Homes | 25 |
| 8 | Est. From ~$1.52M | 17 |
| 9 | Get Price List & Floor Plans | 28 |
| 10 | Lowest EC Land Rate S$692 | 25 |
| 11 | Deferred Payment Possible | 25 |
| 12 | HDB Upgraders Welcome | 21 |
| 13 | Preview Dec 2026 - Q1 2027 | 26 |
| 14 | Free EC Buyer's Kit | 19 |
| 15 | WhatsApp 9731 7111 | 18 |

Pin headline 1 to position 1 so the project name always shows.

### Descriptions (max 90 chars)

| # | Description | Chars |
|---|---|---|
| 1 | ~265 homes, ~500m to Canberra MRT. One of the last ECs on the old 5-year MOP rules. | 83 |
| 2 | Get estimated prices, sample layouts and the price list the day it's released. | 78 |
| 3 | Upgraders may keep their HDB flat while it's built if the DPS is offered. Register. | 83 |
| 4 | Free buyer's kit: eligibility, loan limits, CPF grants and stack shortlist. | 75 |

### Sitelinks

| Text | Line 1 | Line 2 | Final URL |
|---|---|---|---|
| Estimated Prices | See price guide by layout | From ~$1.52M for a 3-bed | https://sembawang.ec.sg/#prices |
| Sample Floor Plans | 3-bed to 4-bed premium | Layouts by same developer | https://sembawang.ec.sg/#layouts |
| Eligibility & DPS | Income ceiling S$16,000 | Loan limits and CPF grants | https://sembawang.ec.sg/#eligibility |
| Location & MRT | ~500m to Canberra MRT | Woodlands in three stops | https://sembawang.ec.sg/#location |

### Callouts

5-Year MOP · ~500m to MRT · Low-Rise Living · ~265 Units Only · Free Buyer's Kit · Near Primary Schools · Landed Enclave

## Tracking UTM

Set this as the **Final URL suffix** at account level so every lead records the campaign and keyword:
```
utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={creative}
```
Leave auto-tagging on so the `gclid` is captured too.

## Weekly checks

- Search Terms report: add negatives, add winning terms as exact match.
- Cost per lead by ad group: move budget to the cheapest.
- Lead quality: mark junk leads in your Sheet; if one keyword keeps sending them, pause it.
- Once prices are out, update the page and ad copy (replace estimates with "From $X").
