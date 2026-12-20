# Mobi Craft — Amazon Appstore Developer Website

Ye website **Amazon Appstore developer Mobi Craft** ke liye hai. Website static HTML/CSS/JavaScript par bani hai aur GitHub Pages par FREE host ho sakti hai.

## Contact / publisher details

- Brand: **Mobi Craft**
- Email: **awais133121@gmail.com**
- Official Amazon developer results: <https://www.amazon.com/s?i=mobile-apps&rh=p_4%3AMobi%2BCraft>
- Website tagline: **Crafted for play. Made to explore.**
- Play Store ka button nahin hai. **Amazon Appstore** button hai.

## Zaroori: apps list kyun empty hai?

Amazon ka search page automated access par block ho raha tha. Isliye games ki names, screenshots, ratings ya statistics **guess nahin kiye**. User ke diye huay Amazon profile results link ko Home, Games aur Store sections mein use kiya gaya hai.

## Site ka structure

| File | Kaam |
|------|------|
| `index.html` | Homepage (dark/lime creative design) |
| `style.css` | Complete responsive styling |
| `site-data.js` | App list, email, profile link aur social links |
| `app.js` | Games grid, category filters, search, details popup, mobile menu |
| `privacy.html` | Complete standalone Privacy Policy |
| `terms.html` | Complete standalone Terms & Conditions |
| `legal.js` | Legal page mobile menu |
| `assets/logo.svg` | Original editable brand logo |
| `assets/hero-art.svg` | Original gaming artwork; editable SVG |
| `assets/favicon.svg` | Browser favicon |

## Game kaise add karein?

`site-data.js` kholo aur `games: [ ]` mein game objects add karo. Example **sirf template** hai, koi published app claim nahin:

```js
games: [
  {
    title: 'YOUR REAL GAME TITLE',
    category: 'Simulation',
    shortDescription: 'One short sentence about the real gameplay.',
    longDescription: 'A factual description of the real game.',
    image: 'assets/your-game-cover.jpg',
    amazonUrl: 'https://www.amazon.com/dp/REAL_ASIN_HERE',
    features: ['Real feature one', 'Real feature two']
  }
]
```

- `image` mein JPG/PNG/WebP link ya `assets/` ke andar image ka path de sakte ho.
- `amazonUrl` mein **real product-detail link** daalna. Jab link nahin hoga tab publisher results page open hoga.
- `category` se filters automatically bante hain.
- Search field game title, short description aur category search karta hai.
- `View details` se modal open hota hai. Close `×` ya Escape se hoga.
- Game remove karne ke liye uska `{ ... }` object delete kar do, commas check karna.
- Non-verified data, fake game icons, fake ratings, downloads **mat add karna**.

## Contact aur social links edit

`site-data.js` mein:

```js
email: 'awais133121@gmail.com',
// Facebook/Instagram/YouTube/TikTok/LinkedIn URLs jab milen tab add karo.
socialLinks: { facebook: '', instagram: '', youtube: '', tiktok: '', linkedin: '' }
```

Empty social links show nahin hote. Homepage contact email `site-data.js` se update hoti hai. **Privacy Policy aur Terms ke liye** agar email change karo, `privacy.html` aur `terms.html` mein bhi email replace karna.

## Logo aur artwork

- `assets/logo.svg`: SVG vector logo hai; Inkscape/Figma/Illustrator ya text editor mein colors/path edit kar sakte ho.
- `assets/hero-art.svg`: original conceptual artwork hai; kisi published game's screenshot ke taur par use nahin kiya gaya.
- Agar apna logo use karna chaho to `logo.svg` ko valid SVG se replace karo. Same file name rakhne se links nahin tootenge.

## GitHub Pages publish kaise karein?

1. ZIP **extract** karo.
2. New GitHub repository banao, ya existing repo open karo.
3. Extracted folder **ke andar ki files** (index.html, style.css, assets folder, etc.) repository ke ROOT mein upload karo.
4. GitHub → `Settings` → `Pages` → `Build and deployment` → `Deploy from a branch` → `main` branch → `/(root)` → `Save`.
5. Site link normally `https://USERNAME.github.io/REPOSITORY/` hota hai. Agar repository ka naam `USERNAME.github.io` hai, to `https://USERNAME.github.io/` hota hai.
6. Privacy Policy: `https://YOUR-SITE-URL/privacy.html`
7. Terms & Conditions: `https://YOUR-SITE-URL/terms.html`

GitHub settings mein first deployment ka kuch waqt lag sakta hai. Site ke links relative hain, isliye project repo mein bhi work karte hain.

## Legal/publishing checklist — must review before publishing

**Ye drafts hain, verified legal compliance ki guarantee nahin.**

- Har game mein **actual SDKs** (Ads, Analytics, Crashlytics, login, cloud save) aur **actual data collection** verify karo.
- Agar service collect/share karta hai, privacy mein **provider names, data categories, uses, consent options** aur store questionnaire ko true data ke mutabiq update karo.
- Amazon Developer Console ki **User Data Privacy questionnaire** mein jo answers hain, woh published policy aur in-app behavior se match karne chahiye.
- Agar app mein account creation hai, Amazon ke **account/data deletion** questions aur links ko appropriately fulfill karo.
- Agar kids-targeted apps hain, audience, parental consent, COPPA/other child privacy requirements review karo.
- Appstore account ka legal owner/business address ya local mandatory disclosures agar law/store requires kare, true data se add karo. **Abhi invent nahin kiye.**
- Amazon par transactions, refunds, subscriptions aur purchases real game ke mutabiq describe karo.
- Agar new analytics, pixel, font, embedded video ya tracking lagao, Privacy Policy ka website section update karo. Site CSS currently Google Fonts external request karti hai; disclosure included hai.

Official Amazon docs (for your review):
- https://developer.amazon.com/docs/policy-center/privacy-security
- https://developer.amazon.com/docs/app-submission/appstore-privacy-labels
- https://developer.amazon.com/docs/app-submission/user-account-and-data-deletion

## Final notes

Website locally static hai; koi paid hosting ya database required nahin. Agar browser mein `file://` se local run karo to links and most features work karne chahiye. Real Amazon store page region/device ke mutabiq show ho sakta hai. Website **Amazon se officially affiliated nahin** hai.
