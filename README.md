# Insurance Broker Website (Template 6, Sassy theme)

A complete, static, multi theme website for an IRDAI registered insurance broker in India. It explains personal and business insurance, shows how the broker helps with claims, servicing and renewals, and makes it easy to call, WhatsApp, email or request a callback.

- 79 pages in folders by purpose: insurance, business, claims, services, resources, company and legal
- Built on the **Sassy** theme design: lavender hero boxes with a floating header, gradient buttons with glow, glowing label badges with gradient text, Title Case DM Sans headings, Golos Text body, pale blue 24px cards, blue dashboard cards, marquee outline words, dashed hotspot lines and a lavender footer box
- Six colour themes, each with a light and a dark mode, switched from one place
- Every page has its own hero layout, page flow and signature section, while sharing one header, footer and theme
- No framework, no build step, no backend: HTML, CSS, JavaScript, Bootstrap 5.3, AOS, GSAP, Bootstrap Icons and Font Awesome
- No quote pages, calculators, claim tracking, login, portal or payment

## 1. Opening and hosting

Double click `index.html`, or upload the whole folder to any static host (Apache, Nginx, IIS, Netlify, GitHub Pages, S3). All links are relative and include the file name (for example `../claims/index.html`), so the site also works from the disk.

The libraries are stored in `assets/vendor`. Google Fonts and the temporary pictures load from the internet.

## 2. Folder structure and path rules

```text
insurance-broker-website/
  index.html, 404.html, sitemap.html, sitemap.xml, robots.txt, README.md
  insurance/   personal insurance (hub, 4 category overviews, 20 product pages)
  business/    SME and commercial insurance (overview, industries, 18 product pages)
  claims/      claim process, claim support and five claim guides
  services/    customer services hub and six service pages
  resources/   knowledge centre, guides, articles, FAQs, rights, fraud awareness
  company/     about, why us, how we are paid, partners, careers, contact
  legal/       privacy, terms, disclaimer, cookies, regulatory disclosures, accessibility
  assets/
    css/themes.css       colour variables only: every theme in light and dark
    css/style.css        tokens, base, header, footer, components, section layouts
    css/pages.css        the signature section of each page, one block per page
    css/responsive.css   every media query
    js/theme.js          theme and mode switcher (loaded in the head, no colour flash)
    js/main.js           menus, animations, tabs, filters, form checks, cookie notice
    vendor/              bootstrap, bootstrap-icons, fontawesome, aos, gsap
    images/logo/         logo.svg, logo-light.svg, favicon.svg
```

Only one level of folders. From the root a link is `insurance/health-insurance.html`; from a folder it is `../insurance/health-insurance.html`.

## 3. Rebranding for a broker

1. **Theme.** Keep `template` or pick `navy`, `teal`, `indigo`, `crimson` or `graphite`. Set it on the html tag of every page with one search and replace: `data-theme="template" data-mode="light"`.
2. **Logo.** Replace `assets/images/logo/logo.svg` (light backgrounds), `logo-light.svg` (dark backgrounds) and `favicon.svg`. The header and footer use a text logo with a shield mark that follows the theme colours; to use an image logo instead, replace the `<a class="brand">` content in each page with an `<img>` of your logo.
3. **Business details.** Search and replace each bracket placeholder (list in Section 8). Also replace `tel:+910000000000`, `https://wa.me/910000000000`, `mailto:support@yourbroker.example` and `https://www.yourbroker.example/` (canonical links, Open Graph and sitemap.xml).
4. **Pictures.** Replace the temporary pictures (list in Section 9). Every picture has a fixed shape in CSS, so a replacement keeps the layout.
5. **Hide the demo switcher.** In `assets/js/theme.js` set `const SHOW_THEME_SWITCHER = false;`.

### Adding a new broker preset

1. Copy one theme block pair (light and dark) in `assets/css/themes.css` and give it a new name, for example `[data-theme="sunrise"]`.
2. Change only the Layer 1 values (`--brand-50` to `--brand-900`, `--accent-*`, `--neutral-*`) and the matching Layer 2 colours that are written as values.
3. Add the name to the `THEMES` list in `assets/js/theme.js` if the demo switcher is used.
4. Check contrast in light and dark mode (white text on `--primary` and on `--bg-dark`, body text on `--bg`).

## 4. Template theme map (Sassy to our tokens)

| Sassy value | Where Sassy uses it | Our token |
| --- | --- | --- |
| `#0025E9` primary blue | buttons, links, highlights, icons | `--primary`, `--brand-500` |
| `#405FFF` lighter blue | gradients, secondary accents | `--secondary` |
| `#ABBBF2` lavender | hero gradient, soft shapes | `--accent` (with dark text `--on-accent`), `--brand-200` |
| `#F3F6FE` pale blue | soft section backgrounds | `--bg-soft` |
| `#0F1220` deep navy | dark sections, footer | `--bg-dark`, `--footer-bg`, `--heading` |
| `#5A5A5A` grey | body text | `--text` |
| `#D9D9D9` light grey | borders | `--border` (slightly tinted) |
| `#FFFFFF` | page and card background | `--bg`, `--surface` |
| DM Sans 600 | headings | `--font-heading` |
| Golos Text 400 | body text | `--font-body` |
| Radius 5, 12, 24 px and pill | inputs, buttons, cards, labels | `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-pill` |
| Soft shadow and thin borders | cards | `--shadow-sm/md/lg`, `--border` |
| Lavender radial gradient with a faint grid | home hero | `--gradient-hero` and `.hero-grid` |
| Floating white info cards | hero picture | `.float-card` (H4) |
| Pill eyebrow label with border | section titles | `.eyebrow` |
| Blue highlighted pricing card | featured plan | `.option-card--hl` (T2) |
| Large outline words | decorative text | `.cta-outline-text` (A3), `.big-num` (C4) |
| Hover lift on cards, fill on buttons | interaction | `.icon-card:hover`, `.btn-ui::before` |

Contrast: every theme was checked for body text, muted text, links, white on primary, white on dark bands and dark text on the accent, in light and dark mode. All pairs pass WCAG AA. The template's light grey text was not used for small text.

Libraries used by Sassy that are not allowed here (jQuery, Swiper, Isotope, Magnific Popup, GSAP ScrollSmoother, nicescroll, select2) were left out; their effects are rebuilt with CSS, AOS and GSAP ScrollTrigger.

## 5. Shared parts mapping

| Sassy part | Becomes |
| --- | --- |
| Transparent header inside the hero box, "Ask an Expert" phone block and gradient button | Slim top bar (legal name and IRDAI line); header that sits over the lavender hero box and turns into a floating glass bar on scroll, with "Ask an Advisor" phone block and "Talk to an Advisor" |
| Dropdown and mega menu | Insurance (5 columns) and Business (4 columns) mega menus with gradient column icons, four dropdowns |
| Mobile side panel | Bootstrap offcanvas with collapsible groups, phone, WhatsApp and the IRDAI line |
| Lavender radial gradient footer box with accordion columns | Lavender footer box: brand block, contact chips, five link columns (collapsible on phones), disclosure card, legal row, social icons |
| Back to top button | Back to top, WhatsApp, theme switcher and a mobile bottom bar (Call, WhatsApp, Talk to an Advisor) |
| Subscribe form field style | Callback form (modal) and contact enquiry form |
| Rounded hero container | Page hero with breadcrumb in the same place on every inner page |
| Section title with pill label | Eyebrow, heading and intro on every section |

Removed from Sassy: preloader, search popup, newsletter, language switcher, cart, login and pricing buttons.

## 6. Layout library and template reference

Every hero sits in the Sassy lavender box with grid lines and a large faint marquee of the page's words along the bottom.

Heroes: H1 text with a framed picture and spinning text badge; H2 arched picture with glow; H3 centred heading with a wide framed picture (Sassy home 3); H4 picture with floating cards joined by dashed lines and dots (Sassy home 2 hotspots); H5 deep blue "dashboard" card with a large faded word (Sassy dashboard section); H6 compact with a checklist card; H7 split screen with a three fact strip; H8 full photo card with a dark fade and a frosted card (Sassy feature video card).

Sections and their Sassy reference: O1 quote paragraph with gradient bars (progress bar section, no numbers); O2 picture with spinning badge and pill tick list (innovation catalysts); O3 big word row with dividers (counter row, no numbers); O4 blue dashboard card with facts; C1 pale blue icon boxes (collaborate anywhere); C2 bento with a blue lead card; C3 zigzag with numbered pills; C4 outline numbers with arched picture; C5 pill tabs with a pale panel (pricing toggle); C6 showcase list with a large framed picture (interactive showcase); C7 lavender panel with gradient circle icons (dashboard list); C8 rounded dark band with glass cards; C9 testimonial style strip cards; V1 two cover cards; V2 pill toggle; V3 blue and pale pair (pricing pair); T1 table with gradient header; T2 plan cards (pricing table, no prices); T3 side pill tabs; T4 stacked rows; S1 nodes on a dashed line (hotspot lines); S2 gradient timeline; S3 gradient icon steps; S4 gradient number cards; K1 lavender box with glass checklist; K2 checklist pills; K3 numbered accordion; F1 to F3 Sassy FAQ accordion; P1 to P3 contact style help panels; A1 lavender "join now" box; A2 blue split card; A3 centred with outline marquee.

Backgrounds follow three rhythms (R1, R2, R3) of plain, soft and dark band sections; two dark bands never sit together.

## 7. Pages, hero layout, flow and signature section

| Page | Hero | Flow | Rhythm | Signature section |
| --- | --- | --- | --- | --- |
| `index.html` | H4 | home | R1 | Life stage strip |
| `404.html` | H1 | utility | R1 | Lost path |
| `sitemap.html` | H6 | utility | R2 | Site tree |
| `insurance/index.html` | H3 | hub | R2 | Cover map |
| `insurance/health-insurance.html` | H1 | Flow 1 | R1 | Anatomy of a health policy |
| `insurance/family-health-insurance.html` | H2 | Flow 2 | R2 | Individual covers and family floater |
| `insurance/senior-citizen-health-insurance.html` | H5 | Flow 4 | R3 | Questions to ask before buying for parents |
| `insurance/critical-illness-insurance.html` | H6 | Flow 6 | R1 | Two lanes: health insurance and critical illness benefit |
| `insurance/top-up-super-top-up.html` | H3 | Flow 5 | R2 | Layers of health cover |
| `insurance/health-insurance-portability.html` | H4 | Flow 3 | R3 | Portability path |
| `insurance/maternity-health-cover.html` | H7 | Flow 7 | R1 | Maternity cover timeline |
| `insurance/motor-insurance.html` | H2 | Flow 3 | R1 | Which cover for which vehicle |
| `insurance/car-insurance.html` | H8 | Flow 5 | R2 | Anatomy of a car policy |
| `insurance/bike-insurance.html` | H1 | Flow 2 | R3 | Before you ride |
| `insurance/electric-vehicle-insurance.html` | H6 | Flow 8 | R1 | Anatomy of an electric vehicle |
| `insurance/motor-add-on-covers.html` | H7 | Flow 9 | R2 | Add-on match board |
| `insurance/life-insurance.html` | H3 | Flow 4 | R1 | Who depends on you |
| `insurance/term-insurance.html` | H4 | Flow 1 | R2 | Policy life line |
| `insurance/savings-and-income-plans.html` | H7 | Flow 10 | R3 | Plan anatomy card |
| `insurance/ulip.html` | H2 | Flow 6 | R1 | Two parts of a ULIP |
| `insurance/retirement-and-pension-plans.html` | H8 | Flow 9 | R2 | Accumulation to annuity bridge |
| `insurance/child-plans.html` | H5 | Flow 2 | R3 | Milestone line |
| `insurance/travel-insurance.html` | H1 | Flow 7 | R1 | Trip journey map |
| `insurance/international-travel-insurance.html` | H3 | Flow 3 | R2 | Destination notes |
| `insurance/student-travel-insurance.html` | H8 | Flow 1 | R3 | Student checklist board |
| `insurance/home-insurance.html` | H4 | Flow 2 | R1 | House cutaway |
| `insurance/personal-accident-insurance.html` | H1 | Flow 5 | R2 | Benefit ladder |
| `insurance/pocket-insurance.html` | H7 | Flow 4 | R3 | None (the shelf of small covers was removed) |
| `business/index.html` | H5 | hub | R1 | Risk map of a business |
| `business/industries.html` | H2 | hub | R2 | Industry explorer |
| `business/employee-benefits.html` | H5 | Flow 3 | R1 | Benefit stack |
| `business/group-health-insurance.html` | H1 | Flow 10 | R2 | Employee journey |
| `business/group-personal-accident-insurance.html` | H2 | Flow 9 | R3 | Scope switch |
| `business/group-term-life-insurance.html` | H8 | Flow 7 | R1 | None (the cover basis tiles were removed) |
| `business/employees-compensation-insurance.html` | H3 | Flow 6 | R2 | Employer duty flow |
| `business/fire-and-property-insurance.html` | H2 | Flow 5 | R1 | None (the under-insurance illustration bar was removed) |
| `business/sme-package-insurance.html` | H7 | Flow 8 | R2 | None (the shop front illustration was replaced with static cards) |
| `business/engineering-insurance.html` | H1 | Flow 4 | R3 | None (the project life bar was replaced with static cards) |
| `business/marine-cargo-insurance.html` | H4 | Flow 9 | R1 | Journey of a shipment |
| `business/liability-insurance.html` | H3 | Flow 1 | R1 | Who can make a claim |
| `business/professional-indemnity-insurance.html` | H8 | Flow 2 | R2 | None (the advice to claim chain was replaced with static cards) |
| `business/cyber-insurance.html` | H5 | Flow 5 | R1 | Incident sequence |
| `business/trade-credit-insurance.html` | H4 | Flow 10 | R2 | Invoice ledger |
| `business/surety-bond-insurance.html` | H1 | Flow 6 | R3 | Three party strip |
| `business/commercial-vehicle-insurance.html` | H7 | Flow 1 | R1 | Fleet type switcher |
| `business/passenger-carrying-vehicle-insurance.html` | H5 | Flow 8 | R2 | Vehicle class strip |
| `business/goods-carrying-vehicle-insurance.html` | H2 | Flow 4 | R3 | Vehicle and goods split panel |
| `claims/index.html` | H1 | claims | R1 | Seven step claim path |
| `claims/claim-support.html` | H1 | claims | R2 | Who does what swim lanes |
| `claims/health-claims.html` | H2 | claims | R3 | Cashless and reimbursement lanes |
| `claims/motor-claims.html` | H4 | claims | R1 | At the accident spot |
| `claims/life-claims.html` | H5 | claims | R2 | Nominee document folder |
| `claims/travel-claims.html` | H8 | claims | R3 | Abroad emergency card |
| `claims/business-claims.html` | H7 | claims | R1 | First steps after a loss |
| `services/index.html` | H6 | hub | R2 | Service desk map |
| `services/policy-support.html` | H3 | service | R1 | Request finder |
| `services/renewals.html` | H2 | service | R2 | Renewal line |
| `services/insurance-review.html` | H4 | service | R3 | Review worksheet |
| `services/advisor-support.html` | H1 | service | R1 | Conversation agenda |
| `services/risk-management-services.html` | H7 | service | R2 | Risk cycle wheel |
| `services/claims-consultancy.html` | H5 | service | R3 | Engagement strip |
| `resources/index.html` | H3 | resource | R1 | Learning paths |
| `resources/insurance-guides.html` | H1 | resource | R2 | Guide shelf |
| `resources/articles.html` | H6 | resource | R3 | Featured article spotlight |
| `resources/article-details.html` | H2 | resource | R1 | Article with key takeaways and reading progress |
| `resources/faq.html` | H5 | resource | R3 | Topic picker with search |
| `resources/policyholder-rights.html` | H7 | resource | R1 | Rights through the policy life |
| `resources/fraud-awareness.html` | H8 | resource | R2 | Spot the red flag |
| `company/about.html` | H2 | company | R1 | How we work story |
| `company/why-us.html` | H1 | company | R2 | Three routes compared |
| `company/how-we-are-paid.html` | H6 | company | R3 | Money flow |
| `company/partners.html` | H3 | company | R1 | Roles triangle |
| `company/careers.html` | H8 | company | R2 |  |
| `company/contact.html` | H4 | company | R3 | Choose how to reach us |
| `legal/privacy-policy.html` | H6 | legal | R1 |  |
| `legal/terms.html` | H6 | legal | R1 |  |
| `legal/disclaimer.html` | H6 | legal | R1 |  |
| `legal/cookie-policy.html` | H6 | legal | R1 |  |
| `legal/regulatory-disclosures.html` | H6 | legal | R1 | Licence card |

## 8. Broker details and placeholders

Filled for BeyondSure from the details published on beyondsure.in (checked 16 Nov 2026):

| Placeholder | Value used |
| --- | --- |
| `[Broker Name]` | BeyondSure |
| `[Legal Entity Name]` | BeyondSure Private Limited (top bar: BeyondSure Pvt Ltd, to keep it on one line) |
| `[Support Phone]` | 1800 572 3234 (links: tel:18005723234) |
| `[WhatsApp Number]` | +91 91365 62180 (links: https://wa.me/919136562180) |
| `[Support Email]` | support@beyondsure.in |
| `[Grievance Email]` | grievance@beyondsure.in |
| `[Grievance Officer Name]` | Mr. Pankaj Kapoor |
| `[Working Hours]` | Monday to Friday, 9:30 AM to 6:30 PM (top bar: Mon to Fri 9:30 to 6:30) |
| `[Registered Office Address]` | 203, Shivam Square, Sahar Road, Koldongri, Andheri (E), Mumbai 400069, Maharashtra (beyondsure.in calls it the corporate office; confirm it is the registered office). The Contact page tile and the Services visit card show Andheri (E), Mumbai to keep the cards even. |
| `[Office City]`, `[Jurisdiction City]` | Mumbai |
| Website domain | https://beyondsure.in (canonical, Open Graph, structured data, sitemap.xml, robots.txt) |
| Social links | LinkedIn, Instagram and YouTube profiles of BeyondSure; the Facebook icon still points to facebook.com |

Still to fill (not published on beyondsure.in): `[Licence Category]`, `[IRDAI Registration No.]`, `[Licence Valid Till]` (top bar and footer on every page, About, Regulatory Disclosures), `[CIN]`, `[Principal Officer Name]`, `[Grievance Phone]` (footer note on every page, FAQs, Policyholder Rights, legal pages), `[Year Established]` (About), `[Fee policy for customers]` (8 pages), `[Premium payment process]` (5 pages), `[Team Member Name]` and `[Designation]` (About), `[Author Name]`, `[Publish Date]` (Articles), `[Date]` (legal pages, last updated), `[Insurer Name]`.
When the licence details are added, check that the top bar text still fits on one line at 1440 px.

## 9. Temporary pictures (388)

All pictures are temporary Unsplash photos, marked with `data-temp-image="true"`. Replace each with the broker's own picture of a similar subject. The alt text describes the picture the section should have.

| Page | Section | Current link | Recommended final picture | Size (px) |
| --- | --- | --- | --- | --- |
| `index.html` | Hero | https://images.unsplash.com/photo-1639979511572-ff346bc5b3b7 | An Indian family sitting together outdoors and smiling | 1000 x 1100 |
| `index.html` | Insurance categories | https://images.unsplash.com/photo-1758691461935-202e2ef6b69f | A doctor talking with a patient in a consultation room | 800 x 600 |
| `index.html` | Why work with an insurance broker | https://images.unsplash.com/photo-1714974528703-e5ad41abc259 | An advisor and a customer sitting at a table with a laptop | 800 x 1000 |
| `index.html` | Services | https://images.unsplash.com/photo-1604177091072-b7b677a077f6 | A customer preparing claim documents on a laptop at home | 800 x 600 |
| `index.html` | Services | https://images.unsplash.com/photo-1564846824194-346b7871b855 | A person filling in a printed form | 800 x 600 |
| `index.html` | Services | https://images.unsplash.com/photo-1454165804606-c3d57bc86b40 | Hands typing on a laptop while reviewing a renewal notice | 800 x 600 |
| `index.html` | Services | https://images.unsplash.com/photo-1758523671285-9ff3f4e0ff38 | A couple going through their insurance papers together | 800 x 600 |
| `index.html` | Advisor section | https://images.unsplash.com/photo-1573497019707-1c04de26e58c | A smiling advisor in a black cardigan | 800 x 700 |
| `404.html` | Hero | https://images.unsplash.com/photo-1660129499804-5aa4fdbe2541 | A signpost with yellow arrows pointing in many directions against a blue sky | 1200 x 900 |
| `insurance/index.html` | Hero | https://images.unsplash.com/photo-1780329944309-08b392306b49 | A family of five posing together outdoors | 1600 x 700 |
| `insurance/index.html` | Insurance categories | https://images.unsplash.com/photo-1584515933487-779824d29309 | Hands held together in a gesture of care | 800 x 600 |
| `insurance/health-insurance.html` | Hero | https://images.unsplash.com/photo-1581056771107-24ca5f033842 | A doctor speaking with a patient in a hospital bed | 1200 x 900 |
| `insurance/health-insurance.html` | Key clauses and add-ons | https://images.unsplash.com/photo-1579154491915-611e891d3a5b | A doctor and nurses at work in an operating room | 800 x 600 |
| `insurance/health-insurance.html` | What to check before you choose | https://images.unsplash.com/photo-1642043175009-5997b3a078d8 | A calculator resting on a pile of bills and papers | 800 x 900 |
| `insurance/health-insurance.html` | How we help | https://images.unsplash.com/photo-1659353888096-cc5e333db5e0 | A doctor holding a clipboard | 800 x 1000 |
| `insurance/family-health-insurance.html` | Hero | https://images.unsplash.com/photo-1657912230234-87f45165424d | Parents and two children relaxing together at home | 1000 x 1100 |
| `insurance/family-health-insurance.html` | What is a family health plan | https://images.unsplash.com/photo-1581952976147-5a2d15560349 | A family relaxing together on a bed at home | 800 x 700 |
| `insurance/family-health-insurance.html` | Why a family needs health cover | https://images.unsplash.com/photo-1484665754804-74b091211472 | A young child playing outdoors in the sun | 800 x 600 |
| `insurance/family-health-insurance.html` | Why a family needs health cover | https://images.unsplash.com/photo-1659352787906-f809a3b9e86e | A couple smiling together at home | 800 x 600 |
| `insurance/family-health-insurance.html` | Why a family needs health cover | https://images.unsplash.com/photo-1632948752104-529eda41d2bc | A father holding his baby in his arms | 800 x 600 |
| `insurance/family-health-insurance.html` | Clauses and add-ons (Restoration tab) | https://images.unsplash.com/photo-1614101062781-09a8dfb90dce | A hospital room with a bed and a patient monitor | 800 x 600 |
| `insurance/family-health-insurance.html` | Clauses and add-ons (Newborn tab) | https://images.unsplash.com/photo-1657912230172-23f8b31665ed | A mother holding her newborn baby | 800 x 600 |
| `insurance/family-health-insurance.html` | Clauses and add-ons (No claim bonus tab) | https://images.unsplash.com/photo-1760633549227-901e0c3cf9d3 | A family with two young children outdoors at sunset | 800 x 600 |
| `insurance/family-health-insurance.html` | Clauses and add-ons (Add-ons tab) | https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2 | Tablets and medicines arranged on a table | 800 x 600 |
| `insurance/family-health-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1758691462126-2ee47c8bf9e7 | A doctor consulting with a mother and her child | 800 x 700 |
| `insurance/senior-citizen-health-insurance.html` | Hero | https://images.unsplash.com/photo-1631217873436-b0fa88e71f0a | A senior couple speaking with a doctor | 1000 x 1000 |
| `insurance/senior-citizen-health-insurance.html` | Who it is for | https://images.unsplash.com/photo-1791318554953-3b0cf0bb2992 | A family of four gathered around a wooden dining table | 800 x 600 |
| `insurance/senior-citizen-health-insurance.html` | Who it is for | https://images.unsplash.com/photo-1631815587646-b85a1bb027e1 | A doctor checking a patient's blood pressure | 800 x 600 |
| `insurance/senior-citizen-health-insurance.html` | Who it is for | https://images.unsplash.com/photo-1576765608535-5f04d1e3f289 | A doctor speaking with a senior patient | 800 x 600 |
| `insurance/senior-citizen-health-insurance.html` | Key clauses for seniors | https://images.unsplash.com/photo-1676281050264-178eff38874a | A woman in a hospital bed being helped by a carer | 800 x 1000 |
| `insurance/senior-citizen-health-insurance.html` | What to check before you choose | https://images.unsplash.com/photo-1758691462413-b07dee2933fe | A doctor taking an elderly patient's blood pressure | 800 x 900 |
| `insurance/senior-citizen-health-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1593100126453-19b562a800c1 | An elderly woman smiling as she hugs a young girl | 800 x 700 |
| `insurance/critical-illness-insurance.html` | Key clauses and optional features | https://images.unsplash.com/photo-1559757175-0eb30cd8c063 | A medical model of a human brain | 800 x 600 |
| `insurance/critical-illness-insurance.html` | Key clauses and optional features | https://images.unsplash.com/photo-1633219664572-473fd988a44f | A woman resting in a hospital bed with an IV drip | 800 x 600 |
| `insurance/critical-illness-insurance.html` | Key clauses and optional features | https://images.unsplash.com/photo-1551076805-e1869033e561 | A quiet white clinical interior | 800 x 600 |
| `insurance/top-up-super-top-up.html` | Hero | https://images.unsplash.com/photo-1579154204601-01588f351e67 | A bright hospital corridor with an admission desk at the end | 1600 x 700 |
| `insurance/top-up-super-top-up.html` | What are top-up and super top-up plans | https://images.unsplash.com/photo-1708449903767-c4e97772c26e | A stethoscope resting on a calculator | 800 x 700 |
| `insurance/top-up-super-top-up.html` | Who it is for | https://images.unsplash.com/photo-1731657021987-65b55c98568d | A young professional working at a desk with a laptop | 800 x 600 |
| `insurance/top-up-super-top-up.html` | How we help | https://images.unsplash.com/photo-1666886573301-b5d526cfd518 | Hands holding a tablet that shows policy documents for review | 800 x 600 |
| `insurance/top-up-super-top-up.html` | How we help | https://images.unsplash.com/photo-1768839720849-fef976b3ffff | A calculator and a pen on a white desk, ready to work out a deductible | 800 x 600 |
| `insurance/top-up-super-top-up.html` | How we help | https://images.unsplash.com/photo-1678940805259-e2be79fa33e4 | A hand filling in a health proposal form beside a stethoscope | 800 x 600 |
| `insurance/top-up-super-top-up.html` | How we help | https://images.unsplash.com/photo-1766299893204-6b5892fa4ed2 | A young woman smiling from a hospital bed during her recovery | 800 x 600 |
| `insurance/health-insurance-portability.html` | Hero | https://images.unsplash.com/photo-1616587224026-668840f26916 | A couple reviewing papers with an advisor at a desk | 1000 x 1100 |
| `insurance/health-insurance-portability.html` | Why it matters | https://images.unsplash.com/photo-1721369967228-759150528943 | A health card with a stethoscope resting on it | 800 x 600 |
| `insurance/health-insurance-portability.html` | How we help | https://images.unsplash.com/photo-1583521214690-73421a1829a9 | Stacks of documents and file folders on a desk | 800 x 600 |
| `insurance/health-insurance-portability.html` | How we help | https://images.unsplash.com/photo-1653656120510-b800119e5b73 | A woman comparing plans on a laptop at a table | 800 x 600 |
| `insurance/health-insurance-portability.html` | How we help | https://images.unsplash.com/photo-1777269749032-d8d458ae594d | A hospital corridor with benches outside the admission rooms | 800 x 600 |
| `insurance/health-insurance-portability.html` | Types of portability | https://images.unsplash.com/photo-1631815585553-a8a8d2361e2e | A man having his blood pressure checked during a health review | 800 x 600 |
| `insurance/health-insurance-portability.html` | Types of portability | https://images.unsplash.com/photo-1677028096661-18f546ecc692 | A family of four sitting together on a couch at home | 800 x 600 |
| `insurance/health-insurance-portability.html` | Types of portability | https://images.unsplash.com/photo-1771979788419-84487b12e3a0 | A man signing a form at an insurer service counter | 800 x 600 |
| `insurance/maternity-health-cover.html` | Hero | https://images.unsplash.com/photo-1493894473891-10fc1e5dbd22 | An expecting mother holding her belly in soft daylight | 1000 x 1100 |
| `insurance/maternity-health-cover.html` | Who it is for | https://images.unsplash.com/photo-1632053652571-a6a45052bbbd | A doctor talking with a pregnant woman in a waiting room | 800 x 600 |
| `insurance/maternity-health-cover.html` | Why it matters | https://images.unsplash.com/photo-1544126592-807ade215a0b | A newborn baby sleeping peacefully | 800 x 1000 |
| `insurance/maternity-health-cover.html` | Where maternity cover comes from | https://images.unsplash.com/photo-1691139600923-8fba078704b0 | A pregnant woman at a check-up with her doctor | 800 x 600 |
| `insurance/maternity-health-cover.html` | Where maternity cover comes from | https://images.unsplash.com/photo-1713865473005-c47c7c360ff6 | A woman comparing policy options on a laptop at home | 800 x 600 |
| `insurance/maternity-health-cover.html` | Where maternity cover comes from | https://images.unsplash.com/photo-1701760211194-8ce4c03b8da5 | Two colleagues going through details on a laptop at work | 800 x 600 |
| `insurance/motor-insurance.html` | Hero | https://images.unsplash.com/photo-1726412181515-b8b14f45160d | Cars, scooters and motorcycles moving together on a busy Indian street | 1000 x 1100 |
| `insurance/motor-insurance.html` | Why motor insurance matters | https://images.unsplash.com/photo-1711358876889-ed28e5594e2f | People riding scooters down a busy street | 800 x 600 |
| `insurance/motor-insurance.html` | Who needs which motor policy | https://images.unsplash.com/photo-1549317661-bd32c8ce0db2 | A small hatchback parked on a quiet residential street | 800 x 1000 |
| `insurance/motor-insurance.html` | How we help with motor insurance | https://images.unsplash.com/photo-1769961236211-3046cbcc474d | A new red car decorated with a flower garland on delivery | 800 x 600 |
| `insurance/motor-insurance.html` | How we help with motor insurance | https://images.unsplash.com/photo-1677163488586-e70b17e59aab | A white car parked in a parking lot | 800 x 600 |
| `insurance/motor-insurance.html` | How we help with motor insurance | https://images.unsplash.com/photo-1673187139211-1e7ec3dd60ec | A damaged car being carried on a flatbed tow truck | 800 x 600 |
| `insurance/motor-insurance.html` | What to check before choosing | https://images.unsplash.com/photo-1484373030460-8de45ac8796d | A driver seated in a car with both hands on the steering wheel | 800 x 600 |
| `insurance/motor-insurance.html` | Types of motor policy (Third-party only tab) | https://images.unsplash.com/photo-1765446647632-cf6ee5c9ad7a | A car driving along a highway at sunset | 800 x 600 |
| `insurance/motor-insurance.html` | Types of motor policy (Comprehensive tab) | https://images.unsplash.com/photo-1713623311317-d3c43a4be4cf | A car that has crashed into another car | 800 x 600 |
| `insurance/motor-insurance.html` | Types of motor policy (Own damage only tab) | https://images.unsplash.com/photo-1625047509168-a7026f36de04 | A black SUV parked in a garage | 800 x 600 |
| `insurance/motor-insurance.html` | Types of motor policy (Long-term tab) | https://images.unsplash.com/photo-1761993600321-757e086491c0 | New cars loaded onto a car carrier truck | 800 x 600 |
| `insurance/car-insurance.html` | Hero | https://images.unsplash.com/photo-1581793745862-99fde7fa73d2 | A family car driving along a mountain highway | 1600 x 800 |
| `insurance/car-insurance.html` | What car insurance is | https://images.unsplash.com/photo-1761047321481-abbdcfb7ff00 | A family travelling together in a car on a day trip | 800 x 700 |
| `insurance/car-insurance.html` | Why a car policy matters | https://images.unsplash.com/photo-1585014165903-6d6c6ebad3e9 | The instrument cluster of a car dashboard | 800 x 1000 |
| `insurance/car-insurance.html` | Who needs car insurance | https://images.unsplash.com/photo-1502877338535-766e1452684a | A new blue car parked outdoors in daylight | 800 x 600 |
| `insurance/car-insurance.html` | How we help with a car policy | https://images.unsplash.com/photo-1771244678811-50c22f17c791 | An advisor going through car policy options on a laptop | 800 x 600 |
| `insurance/car-insurance.html` | How we help with a car policy | https://images.unsplash.com/photo-1794208709628-7282d8f41bbb | A salesperson talking to a couple beside a car in a showroom | 800 x 600 |
| `insurance/car-insurance.html` | How we help with a car policy (At claim time tab) | https://images.unsplash.com/photo-1625047509248-ec889cbff17f | A car being inspected in a workshop during a claim survey | 800 x 600 |
| `insurance/car-insurance.html` | How we help with a car policy (Renewal tab) | https://images.unsplash.com/photo-1761014586544-53fe5e1f1e25 | Hands passing a car key from one person to another | 800 x 600 |
| `insurance/bike-insurance.html` | Hero | https://images.unsplash.com/photo-1558981806-ec527fa84c39 | A rider in a helmet on a motorcycle on an open road | 1200 x 900 |
| `insurance/bike-insurance.html` | What bike insurance is | https://images.unsplash.com/photo-1568772585407-9361f9bf3a87 | A red motorcycle parked beside a wall in daylight | 800 x 700 |
| `insurance/bike-insurance.html` | Why bike insurance matters | https://images.unsplash.com/photo-1609630875171-b1321377ee65 | An orange motorcycle parked on a city street | 800 x 600 |
| `insurance/bike-insurance.html` | Why bike insurance matters | https://images.unsplash.com/photo-1485965120184-e220f721d03e | A scooter parked against a wall outside a block of flats | 800 x 600 |
| `insurance/bike-insurance.html` | Why bike insurance matters | https://images.unsplash.com/photo-1661868678541-39732f663f48 | A man riding a motorcycle through a flooded street | 800 x 600 |
| `insurance/bike-insurance.html` | Claims servicing and renewal | https://images.unsplash.com/photo-1636761358757-0a616eb9e17e | A mechanic working on a motorcycle in a garage | 800 x 600 |
| `insurance/bike-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1759906337374-dcacc4ec1727 | A rider wearing a red motorcycle helmet and jacket | 800 x 700 |
| `insurance/electric-vehicle-insurance.html` | Why electric vehicles need a closer look | https://images.unsplash.com/photo-1617788138017-80ad40651399 | A white electric car parked outdoors | 800 x 1000 |
| `insurance/electric-vehicle-insurance.html` | What to check before choosing | https://images.unsplash.com/photo-1767949419814-df711ce9d7b6 | A charging plug inserted into an electric car | 800 x 600 |
| `insurance/electric-vehicle-insurance.html` | Add-ons for electric vehicles | https://images.unsplash.com/photo-1767990495521-95cceb571125 | Battery parts and orange high-voltage cables inside an electric vehicle | 800 x 600 |
| `insurance/electric-vehicle-insurance.html` | Add-ons for electric vehicles | https://images.unsplash.com/photo-1745392842741-10dd83fa4dca | A person holding a charging plug and cable beside an electric car | 800 x 600 |
| `insurance/electric-vehicle-insurance.html` | Add-ons for electric vehicles | https://images.unsplash.com/photo-1730514785075-b065c757b653 | A car carried on a flatbed tow truck after a breakdown | 800 x 600 |
| `insurance/electric-vehicle-insurance.html` | Add-ons for electric vehicles | https://images.unsplash.com/photo-1711921127505-f4a8727329a5 | A white electric car driving along a winding road | 800 x 600 |
| `insurance/electric-vehicle-insurance.html` | How we help with electric vehicle cover | https://images.unsplash.com/photo-1593941707882-a5bba14938c7 | An electric car being charged at a public charging point | 800 x 600 |
| `insurance/electric-vehicle-insurance.html` | Claims servicing and renewal | https://images.unsplash.com/photo-1576659698370-5bb6e1055990 | Electric scooters parked beside a street | 800 x 600 |
| `insurance/electric-vehicle-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1728473671228-03d0d5577269 | A new car on display in a showroom | 800 x 700 |
| `insurance/motor-add-on-covers.html` | Hero | https://images.unsplash.com/photo-1771340012319-0b4fca008b54 | A mechanic working on a car engine in a workshop | 1000 x 1100 |
| `insurance/motor-add-on-covers.html` | Checks before adding an add-on | https://images.unsplash.com/photo-1503376780353-7e6692767b70 | A car driving along a road at night | 800 x 900 |
| `insurance/motor-add-on-covers.html` | Types of add-on | https://images.unsplash.com/photo-1727893119356-1702fe921cf9 | A bright garage workshop with a car raised on a lift for repair | 800 x 600 |
| `insurance/motor-add-on-covers.html` | Types of add-on | https://images.unsplash.com/photo-1654027197679-84c14708d5de | A car with a dented front bumper | 800 x 600 |
| `insurance/motor-add-on-covers.html` | Types of add-on | https://images.unsplash.com/photo-1533473359331-0135ef1b58bf | A car stopped on a long empty road in open country | 800 x 600 |
| `insurance/motor-add-on-covers.html` | Types of add-on | https://images.unsplash.com/photo-1758525747638-25563afc9ff5 | A smiling driver at the wheel, enjoying a claim-free year | 800 x 600 |
| `insurance/motor-add-on-covers.html` | How we help with add-ons | https://images.unsplash.com/photo-1645445522156-9ac06bc7a767 | A man fitting a tyre in a garage | 800 x 1000 |
| `insurance/life-insurance.html` | Hero | https://images.unsplash.com/photo-1780329946888-0db2441b249c | Three generations of one Indian family sitting together at home | 1600 x 700 |
| `insurance/life-insurance.html` | Who life insurance is for | https://images.unsplash.com/photo-1543342384-1f1350e27861 | Parents smiling with their baby at home | 800 x 600 |
| `insurance/life-insurance.html` | Who life insurance is for | https://images.unsplash.com/photo-1626178793926-22b28830aa30 | A man holding a model house at a desk with a calculator | 800 x 600 |
| `insurance/life-insurance.html` | Who life insurance is for | https://images.unsplash.com/photo-1753184863498-72e77c60888b | A man running his small snack and drinks shop | 800 x 600 |
| `insurance/life-insurance.html` | Riders and key clauses | https://images.unsplash.com/photo-1788792219005-19868444b1ef | An ambulance driving on a road lined with trees | 800 x 1000 |
| `insurance/life-insurance.html` | What to check before choosing | https://images.unsplash.com/photo-1648221350871-e3ae3c8d0f58 | A family standing together in a field at sunset | 800 x 900 |
| `insurance/life-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1659080926109-2bfa668330c0 | A couple holding a laptop and a notebook while planning | 800 x 700 |
| `insurance/term-insurance.html` | Hero | https://images.unsplash.com/photo-1757489858033-5648a7d00969 | A father holding his young child outdoors at sunset | 1000 x 1100 |
| `insurance/term-insurance.html` | Riders and add-ons | https://images.unsplash.com/photo-1624272864537-8ecc72b67958 | A father hugging his laughing young daughter | 800 x 600 |
| `insurance/term-insurance.html` | What to check before you apply | https://images.unsplash.com/photo-1615461066159-fea0960485d5 | A healthcare worker in gloves drawing blood for a medical test | 800 x 900 |
| `insurance/term-insurance.html` | How we help | https://images.unsplash.com/photo-1714974528718-b3b52f91c334 | An advisor and clients talking around a table | 800 x 1000 |
| `insurance/savings-and-income-plans.html` | Hero | https://images.unsplash.com/photo-1659352790654-058e9077a4f4 | A couple planning together at home with a notebook open on the table | 1000 x 1100 |
| `insurance/savings-and-income-plans.html` | Who these plans suit | https://images.unsplash.com/photo-1633158829556-6ea20ad39b4f | A man holding a glass jar labelled savings | 800 x 600 |
| `insurance/savings-and-income-plans.html` | Who these plans suit | https://images.unsplash.com/photo-1508028922235-7b9a1b690358 | An older man sitting alone on a park bench | 800 x 600 |
| `insurance/savings-and-income-plans.html` | Who these plans suit | https://images.unsplash.com/photo-1659355894059-c6b57f5bc8e9 | A self-employed professional holding a tablet | 800 x 600 |
| `insurance/savings-and-income-plans.html` | Key clauses | https://images.unsplash.com/photo-1579621970563-ebec7560ff3e | A green plant growing from a pile of coins | 800 x 1000 |
| `insurance/savings-and-income-plans.html` | Closing call to action | https://images.unsplash.com/photo-1758522490273-83abd2c9c3d4 | A couple looking at a smartphone together | 800 x 700 |
| `insurance/ulip.html` | Hero | https://images.unsplash.com/photo-1487754180451-c456f719a1fc | A person reading printed policy documents at a desk | 1000 x 1100 |
| `insurance/ulip.html` | Key features and add-ons | https://images.unsplash.com/photo-1767424196045-030bbde122a4 | A hand holding a tablet that shows a market chart | 800 x 600 |
| `insurance/ulip.html` | Key features and add-ons | https://images.unsplash.com/photo-1710149459994-480e2b5c3b16 | A person withdrawing money at an ATM | 800 x 600 |
| `insurance/ulip.html` | Key features and add-ons | https://images.unsplash.com/photo-1534951009808-766178b47a4f | Stacks of gold coins on a white surface | 800 x 600 |
| `insurance/ulip.html` | Servicing and claims | https://images.unsplash.com/photo-1579532582937-16c108930bf6 | A close view of a printed statement with figures | 800 x 600 |
| `insurance/ulip.html` | What to check before you choose | https://images.unsplash.com/photo-1745270917331-787c80129680 | A market graph showing rising and falling values | 800 x 600 |
| `insurance/retirement-and-pension-plans.html` | Hero | https://images.unsplash.com/photo-1780314501266-0158179ba545 | An elderly man and a young boy sitting together, smiling | 1600 x 800 |
| `insurance/retirement-and-pension-plans.html` | Types of plans | https://images.unsplash.com/photo-1633158829875-e5316a358c6f | A glass jar of coins with a small plant growing from it, savings that build up over the years | 800 x 600 |
| `insurance/retirement-and-pension-plans.html` | Types of plans | https://images.unsplash.com/photo-1508963493744-76fce69379c0 | A retired couple sitting on a bench by the sea, enjoying a regular income | 800 x 600 |
| `insurance/retirement-and-pension-plans.html` | Types of plans | https://images.unsplash.com/photo-1758691031749-607d43c14f63 | An older couple at home reading through their policy documents together | 800 x 600 |
| `insurance/retirement-and-pension-plans.html` | Types of plans | https://images.unsplash.com/photo-1768242079046-c9c633187db1 | A finger tracing a market chart on a tablet, fund value that moves up and down | 800 x 600 |
| `insurance/retirement-and-pension-plans.html` | What to check before you choose | https://images.unsplash.com/photo-1768898548611-2dd94e452538 | A couple walking by a river at sunset | 800 x 900 |
| `insurance/retirement-and-pension-plans.html` | How we help | https://images.unsplash.com/photo-1559839734-2b71ea197ec2 | A professional woman standing outdoors, ready to help with planning | 800 x 1000 |
| `insurance/child-plans.html` | Hero | https://images.unsplash.com/photo-1531482615713-2afd69097998 | A parent and child studying together at a table with a laptop | 1000 x 1000 |
| `insurance/child-plans.html` | What a child plan is | https://images.unsplash.com/photo-1534818113099-dbe2b2e800ae | A mother and child smiling together in a close embrace | 800 x 700 |
| `insurance/child-plans.html` | Why child plans matter | https://images.unsplash.com/photo-1509062522246-3755977927d7 | Students sitting in a classroom | 800 x 600 |
| `insurance/child-plans.html` | Why child plans matter | https://images.unsplash.com/photo-1541339907198-e08756dedf3f | Graduates throwing their caps in the air | 800 x 600 |
| `insurance/child-plans.html` | Why child plans matter | https://images.unsplash.com/photo-1503676260728-1c00da094a0b | School books with an apple on a desk | 800 x 600 |
| `insurance/child-plans.html` | Key clauses and riders | https://images.unsplash.com/photo-1621176244729-644a73b56dfe | A mother lifting her baby up in a garden, the plan carries on for the child | 800 x 600 |
| `insurance/child-plans.html` | Key clauses and riders | https://images.unsplash.com/photo-1730130596425-197566414dc4 | A family sitting together at home, the people a nominee looks after | 800 x 600 |
| `insurance/child-plans.html` | Key clauses and riders | https://images.unsplash.com/photo-1523580846011-d3a5bc25702b | A graduate in cap and gown, the kind of milestone a payout is planned for | 800 x 600 |
| `insurance/child-plans.html` | Key clauses and riders | https://images.unsplash.com/photo-1758691463331-2ac00e6f676f | A doctor examining a young boy while his mother sits beside him | 800 x 600 |
| `insurance/child-plans.html` | Servicing and claims | https://images.unsplash.com/photo-1685401704618-fd8243812ef7 | A group of graduates in gowns walking together | 800 x 600 |
| `insurance/child-plans.html` | Closing call to action | https://images.unsplash.com/photo-1531983412531-1f49a365ffed | A father holding his baby while talking with an advisor | 800 x 700 |
| `insurance/travel-insurance.html` | Hero | https://images.unsplash.com/photo-1603792835233-f4f7c2497d4f | A traveller standing with her suitcases in an airport terminal | 1200 x 900 |
| `insurance/travel-insurance.html` | Who needs travel insurance | https://images.unsplash.com/photo-1760532889978-c0168d2a4bbc | A family walking on a beach at sunset | 800 x 600 |
| `insurance/travel-insurance.html` | Why travel insurance matters | https://images.unsplash.com/photo-1503365194569-df4e1d04cec1 | Travellers with luggage in an airport departure hall | 800 x 1000 |
| `insurance/travel-insurance.html` | Types of travel plan (Single trip tab) | https://images.unsplash.com/photo-1786021114316-58bd9b0edfcd | A silver suitcase with its handle extended in a modern airport | 800 x 600 |
| `insurance/travel-insurance.html` | Types of travel plan (Annual multi-trip tab) | https://images.unsplash.com/photo-1504150558240-0b4fd8946624 | A frequent traveller with luggage walking through an airport | 800 x 600 |
| `insurance/travel-insurance.html` | Types of travel plan (Family plan tab) | https://images.unsplash.com/photo-1772305436753-e308844ecda2 | A happy family enjoying a sunny day at the beach on holiday | 800 x 600 |
| `insurance/travel-insurance.html` | Types of travel plan (Within India tab) | https://images.unsplash.com/photo-1548013146-72479768bada | Visitors at the Taj Mahal in Agra on a trip within India | 800 x 600 |
| `insurance/international-travel-insurance.html` | Hero | https://images.unsplash.com/photo-1530521954074-e64f6810b32d | A traveller waiting by a large window at an airport before a flight | 1600 x 700 |
| `insurance/international-travel-insurance.html` | Why international cover matters | https://images.unsplash.com/photo-1475503572774-15a45e5d60b9 | A couple walking along a beach on a holiday abroad | 800 x 600 |
| `insurance/international-travel-insurance.html` | Who should consider an international plan | https://images.unsplash.com/photo-1570710891163-6d3b5c47248b | An aircraft flying above the clouds | 800 x 1000 |
| `insurance/international-travel-insurance.html` | How we help with international travel cover | https://images.unsplash.com/photo-1556388158-158ea5ccacbd | An aircraft landing at an airport at the start of a holiday | 800 x 600 |
| `insurance/international-travel-insurance.html` | How we help with international travel cover | https://images.unsplash.com/photo-1581553673739-c4906b5d0de8 | An open passport with colourful visa stamps | 800 x 600 |
| `insurance/international-travel-insurance.html` | How we help with international travel cover | https://images.unsplash.com/photo-1653795163859-9ee39ecc6d62 | Travellers walking through an airport terminal | 800 x 600 |
| `insurance/international-travel-insurance.html` | Checks before choosing an international plan | https://images.unsplash.com/photo-1600091474842-83bb9c05a723 | Medicines, a stethoscope and a first aid kit for travel | 800 x 600 |
| `insurance/student-travel-insurance.html` | Hero | https://images.unsplash.com/photo-1491308056676-205b7c9a7dc1 | A student with a backpack walking across a university campus | 1600 x 800 |
| `insurance/student-travel-insurance.html` | Key benefits and clauses | https://images.unsplash.com/photo-1627556704353-016baeb12c79 | Three graduates in caps and gowns taking a photo | 800 x 600 |
| `insurance/student-travel-insurance.html` | Checks before choosing a student plan | https://images.unsplash.com/photo-1772944780860-e99bd902d59a | A study desk with a globe and a plant | 800 x 900 |
| `insurance/student-travel-insurance.html` | How we help students | https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a | A group of students together outside a university building | 800 x 1000 |
| `insurance/home-insurance.html` | Hero | https://images.unsplash.com/photo-1568605114967-8130f3a36994 | A family home lit warmly at dusk | 1000 x 1100 |
| `insurance/home-insurance.html` | What home insurance is | https://images.unsplash.com/photo-1560518883-ce09059eeffa | A small model house with a set of keys beside it | 800 x 700 |
| `insurance/home-insurance.html` | Why it matters | https://images.unsplash.com/photo-1513694203232-719a280e022f | A bright living room with a sofa and a window | 800 x 600 |
| `insurance/home-insurance.html` | Why it matters | https://images.unsplash.com/photo-1741156386380-0236c72eb6f9 | A hand holding house keys in front of an entrance door | 800 x 600 |
| `insurance/home-insurance.html` | Why it matters | https://images.unsplash.com/photo-1584622650111-993a426fbf0a | A home kitchen with utensils and appliances | 800 x 600 |
| `insurance/home-insurance.html` | Add-ons and extensions (Valuables tab) | https://images.unsplash.com/photo-1769116416641-e714b71851e8 | A jewellery box filled with necklaces, rings and earrings | 800 x 600 |
| `insurance/home-insurance.html` | Add-ons and extensions (Electronics tab) | https://images.unsplash.com/photo-1541766066774-c86dcf76dff2 | A camera beside a laptop on a desk | 800 x 600 |
| `insurance/home-insurance.html` | Add-ons and extensions (Alternate stay tab) | https://images.unsplash.com/photo-1611892440504-42a792e24d32 | A hotel bedroom used as a temporary stay while a home is repaired | 800 x 600 |
| `insurance/home-insurance.html` | Add-ons and extensions (Liability tab) | https://images.unsplash.com/photo-1764174861962-5b109301b1ad | Guests gathered in the kitchen of a home | 800 x 600 |
| `insurance/home-insurance.html` | Claims servicing and renewal | https://images.unsplash.com/photo-1480074568708-e7b720bb3f09 | A small house with a garden in front | 800 x 600 |
| `insurance/home-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1787390629829-abb32b3025c5 | A living room with beige sofas and a wooden coffee table | 800 x 700 |
| `insurance/personal-accident-insurance.html` | Hero | https://images.unsplash.com/photo-1769430636157-e202a5e65461 | A cyclist riding along a quiet road in the morning | 1200 x 900 |
| `insurance/personal-accident-insurance.html` | What personal accident insurance is | https://images.unsplash.com/photo-1767711399505-34c5e994f653 | A man on crutches walking down a sunny street | 800 x 700 |
| `insurance/personal-accident-insurance.html` | Why it matters | https://images.unsplash.com/photo-1758687126864-96b61e1b3af0 | A happy family of three sitting on a couch at home | 800 x 1000 |
| `insurance/personal-accident-insurance.html` | Who it is for | https://images.unsplash.com/photo-1753806901748-4c39b4512d5d | A delivery rider on a motorcycle in city traffic | 800 x 600 |
| `insurance/personal-accident-insurance.html` | How we help | https://images.unsplash.com/photo-1681505504714-4ded1bc247e7 | An adviser and a client at a table going through papers together | 800 x 600 |
| `insurance/personal-accident-insurance.html` | How we help | https://images.unsplash.com/photo-1635859890085-ec8cb5466806 | Several plan papers laid out side by side on a table for comparison | 800 x 600 |
| `insurance/personal-accident-insurance.html` | How we help | https://images.unsplash.com/photo-1726831662518-c48d983f9b86 | A person filling in a proposal form by hand | 800 x 600 |
| `insurance/personal-accident-insurance.html` | How we help | https://images.unsplash.com/photo-1559123633-d373e3384f08 | A medic bandaging an injured foot after an accident | 800 x 600 |
| `insurance/pocket-insurance.html` | Hero | https://images.unsplash.com/photo-1511707171634-5f897ff02aa9 | A smartphone resting on a table | 1000 x 1100 |
| `insurance/pocket-insurance.html` | Who it is for | https://images.unsplash.com/photo-1654063841940-76939eeb1c73 | A young woman sitting on a bed with a laptop | 800 x 600 |
| `insurance/pocket-insurance.html` | Who it is for | https://images.unsplash.com/photo-1721592872734-3398900b195c | An airport departure board showing flight times | 800 x 600 |
| `insurance/pocket-insurance.html` | Who it is for | https://images.unsplash.com/photo-1607863680198-23d4b2565df0 | A piggy bank on a table | 800 x 600 |
| `insurance/pocket-insurance.html` | Key clauses | https://images.unsplash.com/photo-1435527173128-983b87201f4d | An open monthly planner on a wooden desk | 800 x 1000 |
| `insurance/pocket-insurance.html` | What to check before you choose | https://images.unsplash.com/photo-1746006084492-24a8fd02710a | A smartphone with a cracked screen | 800 x 900 |
| `insurance/pocket-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1563013544-824ae1b704d3 | A person holding a bank card while paying online on a laptop | 800 x 700 |
| `business/index.html` | Hero | https://images.unsplash.com/photo-1497366811353-6870744d04b2 | A modern open office floor with rows of desks and people at work | 1000 x 1000 |
| `business/index.html` | Protection by need | https://images.unsplash.com/photo-1781246212288-7fa538344718 | Six colleagues working together around a conference table | 800 x 600 |
| `business/index.html` | Protection by need | https://images.unsplash.com/photo-1545324418-cc1a3fa10c00 | A multi-storey building with rows of windows | 800 x 600 |
| `business/index.html` | Protection by need | https://images.unsplash.com/photo-1573164713988-8665fc963095 | A corridor between rows of servers in a data room | 800 x 600 |
| `business/index.html` | Protection by need | https://images.unsplash.com/photo-1605745341112-85968b19335b | A cargo ship loaded with containers at sea | 800 x 600 |
| `business/index.html` | Solutions by group (People and Benefits tab) | https://images.unsplash.com/photo-1572021335469-31706a17aaef | Four coworkers smiling around a laptop at a table | 800 x 600 |
| `business/index.html` | Solutions by group (Property and Transit tab) | https://images.unsplash.com/photo-1627309366653-2dedc084cdf1 | Tall warehouse shelves filled with cardboard boxes of stock | 800 x 600 |
| `business/index.html` | Solutions by group (Liability and Specialty tab) | https://images.unsplash.com/photo-1562564055-71e051d33c19 | A woman signing a business document beside a colleague | 800 x 600 |
| `business/index.html` | Solutions by group (Vehicles tab) | https://images.unsplash.com/photo-1611746351408-c0a1346be8e8 | A goods truck on the road during the day | 800 x 600 |
| `business/index.html` | Closing call to action | https://images.unsplash.com/photo-1559526324-4b87b5e36e44 | A laptop screen on a tidy desk ready for a planning session | 800 x 700 |
| `business/industries.html` | Hero | https://images.unsplash.com/photo-1513828583688-c52646db42da | A large industrial factory interior with machines and overhead lighting | 1000 x 1100 |
| `business/employee-benefits.html` | Hero | https://images.unsplash.com/photo-1522071820081-009f0129c71c | A team meeting around a table in a modern office | 1000 x 1000 |
| `business/employee-benefits.html` | Why it matters | https://images.unsplash.com/photo-1504384308090-c894fdcc538d | A large open office with rows of desks | 800 x 600 |
| `business/employee-benefits.html` | Who it is for | https://images.unsplash.com/photo-1517486808906-6ca8b3f04846 | A small team standing together outdoors | 800 x 1000 |
| `business/employee-benefits.html` | How we help | https://images.unsplash.com/photo-1503428593586-e225b39bddfe | People taking notes during a planning meeting | 800 x 600 |
| `business/employee-benefits.html` | How we help | https://images.unsplash.com/photo-1565688534245-05d6b5be184a | People discussing papers at a table | 800 x 600 |
| `business/employee-benefits.html` | How we help | https://images.unsplash.com/photo-1522202176988-66273c2fd55f | Two colleagues working together on a laptop | 800 x 600 |
| `business/employee-benefits.html` | Ways to structure the plan (Employer-paid tab) | https://images.unsplash.com/photo-1622675363311-3e1904dc1885 | An employer briefing the team on the benefits plan in a meeting | 800 x 600 |
| `business/employee-benefits.html` | Ways to structure the plan (Contributory tab) | https://images.unsplash.com/photo-1686771416282-3888ddaf249b | An employer and an employee shaking hands on a shared arrangement | 800 x 600 |
| `business/employee-benefits.html` | Ways to structure the plan (Voluntary add-on tab) | https://images.unsplash.com/photo-1761839258568-fd466a93f68b | A family cooking together at home, the dependants an employee can add | 800 x 600 |
| `business/employee-benefits.html` | Ways to structure the plan (Grade-based tab) | https://images.unsplash.com/photo-1758518731296-20e24e58846f | Professionals at different levels of an organisation standing together | 800 x 600 |
| `business/group-health-insurance.html` | Hero | https://images.unsplash.com/photo-1576267423048-15c0040fec78 | A happy team of employees working together around a laptop | 1200 x 900 |
| `business/group-health-insurance.html` | Who it is for | https://images.unsplash.com/photo-1568992688065-536aad8a12f6 | Employees chatting in an office break area | 800 x 600 |
| `business/group-health-insurance.html` | Who it is for | https://images.unsplash.com/photo-1590650516494-0c8e4a4dd67e | Two women working together in an office | 800 x 600 |
| `business/group-health-insurance.html` | Who it is for | https://images.unsplash.com/photo-1600880292203-757bb62b4baf | A woman working at an office desk | 800 x 600 |
| `business/group-health-insurance.html` | Key clauses | https://images.unsplash.com/photo-1516549655169-df83a0774514 | A clean, bright clinic room | 800 x 1000 |
| `business/group-health-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1612349317150-e413f6a5b16d | A doctor in a white coat smiling in a clinic | 800 x 700 |
| `business/group-personal-accident-insurance.html` | Hero | https://images.unsplash.com/photo-1581091226825-a6a2a5aee158 | Factory workers at work on a production floor | 1000 x 1100 |
| `business/group-personal-accident-insurance.html` | What to check before you choose | https://images.unsplash.com/photo-1700727448686-b314cb5f9948 | A group of people working together on a factory floor | 800 x 900 |
| `business/group-personal-accident-insurance.html` | Options for the benefit | https://images.unsplash.com/photo-1766224241974-e6ddb60d2d4e | A mother and her children at the doorway of their home, the family a nominee looks after | 800 x 600 |
| `business/group-personal-accident-insurance.html` | Options for the benefit | https://images.unsplash.com/photo-1732194438396-394d2b7c2436 | A smiling man in a wheelchair working on a laptop at home | 800 x 600 |
| `business/group-personal-accident-insurance.html` | Options for the benefit | https://images.unsplash.com/photo-1723865351429-c1f2fa92a31e | A man resting on a sofa at home while he recovers | 800 x 600 |
| `business/group-personal-accident-insurance.html` | Options for the benefit | https://images.unsplash.com/photo-1758691462878-6edc3d3da1be | A doctor talking with a patient in a clinic | 800 x 600 |
| `business/group-personal-accident-insurance.html` | How we help | https://images.unsplash.com/photo-1600880292089-90a7e086ee0c | A close view of two people shaking hands | 800 x 1000 |
| `business/group-term-life-insurance.html` | Hero | https://images.unsplash.com/photo-1606857521015-7f9fcf423740 | Employees walking through a bright office lobby | 1600 x 800 |
| `business/group-term-life-insurance.html` | Who it is for | https://images.unsplash.com/photo-1542744173-8e7e53415bb0 | A boardroom with people seated around a table | 800 x 600 |
| `business/group-term-life-insurance.html` | Why it matters | https://images.unsplash.com/photo-1589169011402-8b2cbd1ee593 | A mother hugging her child | 800 x 1000 |
| `business/group-term-life-insurance.html` | Types of groups | https://images.unsplash.com/photo-1758691737124-05c5bffe46f0 | A team of colleagues working together around a laptop in an office | 800 x 600 |
| `business/group-term-life-insurance.html` | Types of groups | https://images.unsplash.com/photo-1714647212067-2fd0fa63ccf4 | A couple going through loan papers with an adviser | 800 x 600 |
| `business/group-term-life-insurance.html` | Types of groups | https://images.unsplash.com/photo-1601689892697-b64daa00ff6d | Members of a community group gathered together outside a building | 800 x 600 |
| `business/employees-compensation-insurance.html` | Hero | https://images.unsplash.com/photo-1621905251189-08b45d6a269e | A worker wearing a safety helmet on a work site | 1600 x 700 |
| `business/employees-compensation-insurance.html` | Key clauses | https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d | A warehouse floor with stacked boxes seen from above | 800 x 600 |
| `business/employees-compensation-insurance.html` | Key clauses | https://images.unsplash.com/photo-1527613426441-4da17471b66d | A scientist working with equipment in a laboratory | 800 x 600 |
| `business/employees-compensation-insurance.html` | Key clauses | https://images.unsplash.com/photo-1541888946425-d81bb19240f5 | A container yard seen from above | 800 x 600 |
| `business/fire-and-property-insurance.html` | Hero | https://images.unsplash.com/photo-1587293852726-70cdb56c2866 | Tall warehouse shelves stacked with cartons of stock | 1000 x 1100 |
| `business/fire-and-property-insurance.html` | What fire and property insurance is | https://images.unsplash.com/photo-1759310347467-578dfd846229 | A large industrial warehouse with blue loading gates beside a road | 800 x 700 |
| `business/fire-and-property-insurance.html` | Why property cover matters | https://images.unsplash.com/photo-1765133752164-286a32a29c99 | Ruined buildings and debris after a serious loss, in hazy light | 800 x 1000 |
| `business/fire-and-property-insurance.html` | How we help (Understand tab) | https://images.unsplash.com/photo-1748256086767-8974ee677f77 | An assessor inspecting machinery on a factory floor | 800 x 600 |
| `business/fire-and-property-insurance.html` | How we help (Compare tab) | https://images.unsplash.com/photo-1775163024488-e88e4a71179f | Two people comparing insurance documents at a table | 800 x 600 |
| `business/fire-and-property-insurance.html` | How we help (Set up tab) | https://images.unsplash.com/photo-1764231467852-b609a742e082 | Hands completing and signing a proposal form on a desk | 800 x 600 |
| `business/fire-and-property-insurance.html` | How we help (Review tab) | https://images.unsplash.com/photo-1764795850513-fa8a469a4600 | A woman checking stock on shelves with a tablet before renewal | 800 x 600 |
| `business/sme-package-insurance.html` | Hero | https://images.unsplash.com/photo-1441986300917-64674bd600d8 | Inside a small retail shop with shelves of goods and a billing counter | 1000 x 1100 |
| `business/sme-package-insurance.html` | Why a package | https://images.unsplash.com/photo-1556745757-8d76bdb6984b | A small business owner working on a laptop at an office desk | 800 x 1000 |
| `business/sme-package-insurance.html` | Key sections and clauses | https://images.unsplash.com/photo-1780504863009-5fad6e8e91f8 | A tailor at work in his small workshop, a typical micro enterprise | 800 x 600 |
| `business/sme-package-insurance.html` | Key sections and clauses | https://images.unsplash.com/photo-1766792678407-b85f9f8f8090 | A shop front with its metal security gate pulled down | 800 x 600 |
| `business/sme-package-insurance.html` | Key sections and clauses | https://images.unsplash.com/photo-1727767579106-c30a4c1c74c5 | A closed sign hanging on the door of a shop | 800 x 600 |
| `business/sme-package-insurance.html` | Key sections and clauses | https://images.unsplash.com/photo-1648201637025-1c77b9be3013 | A calculator and a pen resting on a page of figures | 800 x 600 |
| `business/sme-package-insurance.html` | How we help | https://images.unsplash.com/photo-1785216346524-38260d16f87f | A shopkeeper standing inside his small shop | 800 x 600 |
| `business/sme-package-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1756885465373-bce82fd5c944 | A small team meeting in a conference room | 800 x 700 |
| `business/engineering-insurance.html` | Hero | https://images.unsplash.com/photo-1504307651254-35680f356dfd | Aerial view of a construction site with workers and a half-built structure | 1200 x 900 |
| `business/engineering-insurance.html` | Who needs engineering insurance | https://images.unsplash.com/photo-1449157291145-7efd050a4d0e | Looking up at tall office buildings against the sky | 800 x 600 |
| `business/engineering-insurance.html` | Who needs engineering insurance | https://images.unsplash.com/photo-1649777689164-c4ad5dd3a83c | A technician standing in front of a large machine in a factory | 800 x 600 |
| `business/engineering-insurance.html` | Who needs engineering insurance | https://images.unsplash.com/photo-1507679799987-c73779587ccf | A professional walking down a staircase inside an office building | 800 x 600 |
| `business/engineering-insurance.html` | Extensions and key clauses | https://images.unsplash.com/photo-1768926968986-a88590ce5025 | Construction workers in hard hats and safety vests on a building site | 800 x 1000 |
| `business/engineering-insurance.html` | What to check | https://images.unsplash.com/photo-1772442198624-4fc4d7281e89 | An engineer reviewing blueprints at a construction site | 800 x 900 |
| `business/engineering-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1529156069898-49953e39b3ac | People seated and listening at a project briefing | 800 x 700 |
| `business/marine-cargo-insurance.html` | Hero | https://images.unsplash.com/photo-1578575437130-527eed3abbec | A container ship at a port with cranes loading containers | 1000 x 1100 |
| `business/marine-cargo-insurance.html` | What to check | https://images.unsplash.com/photo-1645736315000-6f788915923b | A forklift moving through a warehouse filled with pallets | 800 x 900 |
| `business/marine-cargo-insurance.html` | How we help | https://images.unsplash.com/photo-1436491865332-7a61a109cc05 | View of an aircraft wing above the clouds | 800 x 1000 |
| `business/marine-cargo-insurance.html` | Ways to buy cover (Single shipment tab) | https://images.unsplash.com/photo-1620455800201-7f00aeef12ed | A person loading boxes for a single consignment into a delivery van | 800 x 600 |
| `business/marine-cargo-insurance.html` | Ways to buy cover (Open policy tab) | https://images.unsplash.com/photo-1773126378915-793b5c48fb38 | Shipping containers stacked high at a busy port | 800 x 600 |
| `business/marine-cargo-insurance.html` | Ways to buy cover (Sales turnover tab) | https://images.unsplash.com/photo-1594960598451-f8509775168b | A goods truck carrying a trader's stock on the road | 800 x 600 |
| `business/marine-cargo-insurance.html` | Ways to buy cover (Exports and imports tab) | https://images.unsplash.com/photo-1636545256808-c2f40f2b6cdb | A container ship crossing the open sea with export cargo | 800 x 600 |
| `business/liability-insurance.html` | Hero | https://images.unsplash.com/photo-1604719312566-8912e9227c6a | A busy aisle in a store with shoppers walking between shelves | 1600 x 700 |
| `business/liability-insurance.html` | B7 What to check | https://images.unsplash.com/photo-1767938197183-f779a5ecccef | A yellow wet floor caution sign standing indoors | 800 x 900 |
| `business/liability-insurance.html` | B8 How we help | https://images.unsplash.com/photo-1653503425441-9d975e51ce91 | A business owner and an advisor at a table with a laptop | 800 x 1000 |
| `business/professional-indemnity-insurance.html` | Hero | https://images.unsplash.com/photo-1555421689-491a97ff2040 | A professional writing at a desk while reviewing a client project | 1600 x 800 |
| `business/professional-indemnity-insurance.html` | B1 Overview | https://images.unsplash.com/photo-1460925895917-afdab827c52f | A laptop on a tidy work desk with notes beside it | 800 x 700 |
| `business/professional-indemnity-insurance.html` | B3 Why it matters | https://images.unsplash.com/photo-1434030216411-0b793f4b4173 | A hand sketching plans on paper | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B3 Why it matters | https://images.unsplash.com/photo-1556157382-97eda2d62296 | A man working at his desk with documents in front of him | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B3 Why it matters | https://images.unsplash.com/photo-1455390582262-044cdead277a | A pen writing on a contract document | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1780394799229-ee29ad4b0900 | A row of old, worn binders on a shelf, records of past work | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1577394732330-38cef75bc388 | A pen marking the last days of the year on a calendar | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1516387938699-a93567ec168e | Hands typing a message on a laptop | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1681505531034-8d67054e07f6 | Two people shaking hands over signed papers at a desk | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B9 Claims servicing and renewal | https://images.unsplash.com/photo-1519389950473-47ba0277781c | A work desk seen from above with documents, a notebook and a pen | 800 x 600 |
| `business/professional-indemnity-insurance.html` | B13 Closing call to action | https://images.unsplash.com/photo-1608303588026-884930af2559 | Professionals reviewing architectural blueprints on a desk | 800 x 700 |
| `business/cyber-insurance.html` | Hero | https://images.unsplash.com/photo-1548092372-0d1bd40894a3 | A laptop keyboard lit in blue light in a dark room | 1000 x 1000 |
| `business/cyber-insurance.html` | B1 Overview | https://images.unsplash.com/photo-1558494949-ef010cbdcc31 | Rows of servers in a data centre | 800 x 700 |
| `business/cyber-insurance.html` | B3 Why it matters | https://images.unsplash.com/photo-1614064641938-3bbee52942c7 | A digital padlock glowing on a dark screen | 800 x 1000 |
| `business/cyber-insurance.html` | B2 Who it is for | https://images.unsplash.com/photo-1550751827-4bd374c3f58b | A close view of a circuit board | 800 x 600 |
| `business/cyber-insurance.html` | B8 How we help (Before you buy tab) | https://images.unsplash.com/photo-1552071579-b2c22d332bd2 | An adviser reviewing a business's systems with a colleague at a computer | 800 x 600 |
| `business/cyber-insurance.html` | B8 How we help (At proposal tab) | https://images.unsplash.com/photo-1751448555253-f39c06e29d82 | A security and privacy dashboard showing the status of security controls | 800 x 600 |
| `business/cyber-insurance.html` | B8 How we help (During the year tab) | https://images.unsplash.com/photo-1770777843445-2a1621b1201d | A team working at desks in a modern office | 800 x 600 |
| `business/cyber-insurance.html` | B8 How we help (After an incident tab) | https://images.unsplash.com/photo-1528820624198-03cf9845bec0 | Three people responding to an incident at their computer monitors | 800 x 600 |
| `business/trade-credit-insurance.html` | Hero | https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55 | A parcel being handed over from one person to another | 1000 x 1100 |
| `business/trade-credit-insurance.html` | B2 Who it is for | https://images.unsplash.com/photo-1589793463357-5fb813435467 | Workers in blue uniforms on an assembly line in a large factory | 800 x 600 |
| `business/trade-credit-insurance.html` | B2 Who it is for | https://images.unsplash.com/photo-1721937127582-ed331de95a04 | A distributor's warehouse filled with boxes and pallets | 800 x 600 |
| `business/trade-credit-insurance.html` | B2 Who it is for | https://images.unsplash.com/photo-1691591765923-3bd6f12f4209 | A large cargo ship at sea with port cranes behind it | 800 x 600 |
| `business/trade-credit-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1517245386807-bb43f82c33c4 | Hands working on a laptop while reviewing invoices | 800 x 1000 |
| `business/trade-credit-insurance.html` | B13 Closing call to action | https://images.unsplash.com/photo-1772588627373-729b0f47e5bb | A person reviewing invoices with a calculator and a laptop | 800 x 700 |
| `business/surety-bond-insurance.html` | Hero | https://images.unsplash.com/photo-1477959858617-67f85cf4f1df | An aerial view of a road network, the kind of project where bonds are asked for | 1200 x 900 |
| `business/surety-bond-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1503708928676-1cb796a0891e | An excavator digging earth on a road project | 800 x 600 |
| `business/surety-bond-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1759849556341-f4767cb26ae0 | A crane lifting a bridge section over water | 800 x 600 |
| `business/surety-bond-insurance.html` | B6 Key clauses | https://images.unsplash.com/photo-1763729805496-b5dbf7f00c79 | A man signing a contract document with a pen | 800 x 600 |
| `business/surety-bond-insurance.html` | B9 Claims servicing and renewal | https://images.unsplash.com/photo-1450101499163-c8848c66ca85 | A person signing a printed form | 800 x 600 |
| `business/surety-bond-insurance.html` | B7 What to check | https://images.unsplash.com/photo-1506784983877-45594efa4cbe | Contract documents and a cup of coffee on a desk | 800 x 600 |
| `business/commercial-vehicle-insurance.html` | Hero | https://images.unsplash.com/photo-1778629794381-d3ae4a54311c | A line of trucks driving along a highway | 1000 x 1100 |
| `business/commercial-vehicle-insurance.html` | What to check | https://images.unsplash.com/photo-1601584115197-04ecc0da31d7 | A truck driving on a highway under a clear sky | 800 x 900 |
| `business/passenger-carrying-vehicle-insurance.html` | Hero | https://images.unsplash.com/photo-1570125909232-eb263c188f7e | A double decker city bus driving along a busy street | 1000 x 1000 |
| `business/passenger-carrying-vehicle-insurance.html` | Why passenger vehicle cover matters | https://images.unsplash.com/photo-1544620347-c4fd4a3d5957 | A bus stopped on a city street at night with its lights on | 800 x 1000 |
| `business/passenger-carrying-vehicle-insurance.html` | Add-ons and key clauses | https://images.unsplash.com/photo-1759473434576-bcf2b4c01916 | Passengers seated in rows inside a coach | 800 x 600 |
| `business/passenger-carrying-vehicle-insurance.html` | Add-ons and key clauses | https://images.unsplash.com/photo-1564311049680-67ec2480cc7a | A driver at the wheel of a bus | 800 x 600 |
| `business/passenger-carrying-vehicle-insurance.html` | Add-ons and key clauses | https://images.unsplash.com/photo-1619642751034-765dfdf7c58e | A mechanic working on an engine with a wrench | 800 x 600 |
| `business/passenger-carrying-vehicle-insurance.html` | Add-ons and key clauses | https://images.unsplash.com/photo-1683072347090-ad9fcf109121 | A bus terminal with many buses parked together | 800 x 600 |
| `business/passenger-carrying-vehicle-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1762168534965-93d96666a258 | A man driving an auto rickshaw on a city street | 800 x 700 |
| `business/goods-carrying-vehicle-insurance.html` | Hero | https://images.unsplash.com/photo-1586773860418-d37222d8fce3 | A logistics building with trucks parked at the loading bays | 1000 x 1100 |
| `business/goods-carrying-vehicle-insurance.html` | Who needs goods vehicle cover | https://images.unsplash.com/photo-1519003722824-194d4455a60c | A truck driving along an open road | 800 x 600 |
| `business/goods-carrying-vehicle-insurance.html` | Who needs goods vehicle cover | https://images.unsplash.com/photo-1553413077-190dd305871c | A warehouse aisle with tall racks of boxed goods | 800 x 600 |
| `business/goods-carrying-vehicle-insurance.html` | Who needs goods vehicle cover | https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3 | Aerial view of a container port with stacked containers and trucks | 800 x 600 |
| `business/goods-carrying-vehicle-insurance.html` | Add-ons and key clauses | https://images.unsplash.com/photo-1775670078033-f4685e4a3659 | A driver sitting in the cab of a brightly decorated goods truck | 800 x 1000 |
| `business/goods-carrying-vehicle-insurance.html` | What to check | https://images.unsplash.com/photo-1524813686514-a57563d77965 | Aerial view of traffic moving along a busy road junction | 800 x 900 |
| `business/goods-carrying-vehicle-insurance.html` | Closing call to action | https://images.unsplash.com/photo-1520607162513-77705c0f0d4a | A person working on a laptop at a desk planning transport cover | 800 x 700 |
| `claims/index.html` | Hero | https://images.unsplash.com/photo-1563986768609-322da13575f3 | A man reviewing claim documents on a tablet at his desk | 1200 x 900 |
| `claims/index.html` | Documents commonly needed | https://images.unsplash.com/photo-1584982751601-97dcc096659c | A stethoscope resting on a white surface | 800 x 600 |
| `claims/index.html` | Documents commonly needed | https://images.unsplash.com/photo-1492144534655-ae79c964c9d7 | A car parked in low light after an incident | 800 x 600 |
| `claims/index.html` | Documents commonly needed | https://images.unsplash.com/photo-1762965119363-af950b523dca | Luggage on a conveyor belt at an airport baggage claim | 800 x 600 |
| `claims/index.html` | Documents commonly needed | https://images.unsplash.com/photo-1488646953014-85cb44e25828 | Travel items with a map and a camera on a table | 800 x 600 |
| `claims/index.html` | Closing call to action | https://images.unsplash.com/photo-1770627016447-cb9d29ed0398 | An advisor in a white blazer sitting at her desk | 800 x 700 |
| `claims/claim-support.html` | Hero | https://images.unsplash.com/photo-1626863905121-3b0c0ed7b94c | Claim support advisers wearing headsets, ready to take a customer's call | 1200 x 900 |
| `claims/claim-support.html` | Who Claim Support is for | https://images.unsplash.com/photo-1551836022-d5d88e9218df | A woman working on a laptop in a cafe while reading policy papers | 800 x 700 |
| `claims/claim-support.html` | Keep a claim folder | https://images.unsplash.com/photo-1468779036391-52341f60b55d | A stack of thick document folders kept in order | 800 x 900 |
| `claims/health-claims.html` | Hero | https://images.unsplash.com/photo-1538108149393-fbbd81895907 | A hospital ward with beds and soft daylight | 1000 x 1100 |
| `claims/health-claims.html` | Admission types | https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d | A bright white treatment room ready for a planned admission | 800 x 600 |
| `claims/health-claims.html` | Admission types | https://images.unsplash.com/photo-1758653500493-5c8f44ff3d10 | A nurse attending to a patient on a hospital bed | 800 x 600 |
| `claims/health-claims.html` | Admission types | https://images.unsplash.com/photo-1647446732151-5b0cdc252b4d | An ambulance driving down a street with its lights on | 800 x 600 |
| `claims/health-claims.html` | Documents checklist | https://images.unsplash.com/photo-1577962917302-cd874c4e31d2 | A doctor speaking with a patient in a consultation room | 800 x 900 |
| `claims/motor-claims.html` | Hero | https://images.unsplash.com/photo-1449965408869-eaa3f722e40d | A person driving a car on a road at sunset | 1000 x 1100 |
| `claims/motor-claims.html` | Types of motor claim | https://images.unsplash.com/photo-1673187139612-6bf684a74815 | A car with a damaged front bumper after an accident | 800 x 600 |
| `claims/motor-claims.html` | Types of motor claim | https://images.unsplash.com/photo-1743969453231-01c1f7174c31 | A hooded person forcing open the door of a parked car | 800 x 600 |
| `claims/motor-claims.html` | Types of motor claim | https://images.unsplash.com/photo-1673187139233-a574680b06f6 | One car that has run into another on a city street | 800 x 600 |
| `claims/motor-claims.html` | Survey and repair steps | https://images.unsplash.com/photo-1494976388531-d1058494cdd8 | The front of a car being checked for damage | 800 x 600 |
| `claims/motor-claims.html` | Closing call to action | https://images.unsplash.com/photo-1786119088191-0dabc6908b67 | An overturned car on a road after an accident, with police nearby | 800 x 700 |
| `claims/life-claims.html` | Hero | https://images.unsplash.com/photo-1521791055366-0d553872125f | A person signing a paper at a desk | 1000 x 1000 |
| `claims/life-claims.html` | Role of the nominee and legal heirs | https://images.unsplash.com/photo-1609220136736-443140cffec6 | A family sitting together at home | 800 x 700 |
| `claims/life-claims.html` | Closing call to action | https://images.unsplash.com/photo-1631993926449-b2ad754f5b36 | Two women sitting together at a table in quiet conversation | 800 x 700 |
| `claims/travel-claims.html` | Hero | https://images.unsplash.com/photo-1529074963764-98f45c47344b | An aircraft flying in a clear sky | 1600 x 800 |
| `claims/travel-claims.html` | Claim types in an accordion | https://images.unsplash.com/photo-1473625247510-8ceb1760943f | A traveller with a suitcase beside a large airport window | 800 x 1000 |
| `claims/business-claims.html` | Hero | https://images.unsplash.com/photo-1586528116022-aeda1613c63d | Workers walking through a large warehouse | 1000 x 1100 |
| `claims/business-claims.html` | Claims consultancy for commercial clients | https://images.unsplash.com/photo-1781629478989-6eb7928d371e | An empty, damaged industrial warehouse with a broken roof | 800 x 700 |
| `claims/business-claims.html` | Closing call to action | https://images.unsplash.com/photo-1553028826-f4804a6dba3b | People working together in a busy office | 800 x 700 |
| `services/index.html` | Hero | https://images.unsplash.com/photo-1590650153855-d9e808231d41 | An advisor standing at a desk with a laptop in a bright, open office | 1200 x 900 |
| `services/index.html` | All services | https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a | A group of people in a meeting | 800 x 600 |
| `services/policy-support.html` | Hero | https://images.unsplash.com/photo-1554224155-6726b3ff858f | A stack of policy papers on a desk, ready to be checked | 1600 x 700 |
| `services/policy-support.html` | Types of servicing requests | https://images.unsplash.com/photo-1610850356560-b470d0825d2e | A red mailbox on a wooden post | 800 x 600 |
| `services/policy-support.html` | Closing call to action | https://images.unsplash.com/photo-1499914485622-a88fac536970 | A person typing on a laptop | 800 x 700 |
| `services/renewals.html` | Hero | https://images.unsplash.com/photo-1762341116897-921e2a52f7ff | A woman at her desk reading a policy renewal notice | 1000 x 1100 |
| `services/renewals.html` | Why renew on time | https://images.unsplash.com/photo-1633526543814-9718c8922b7a | A calendar with red pushpins marking dates | 800 x 600 |
| `services/renewals.html` | Why renew on time | https://images.unsplash.com/photo-1765446876114-0608394d5a8b | A silver car parked on a wet road | 800 x 600 |
| `services/renewals.html` | Why renew on time | https://images.unsplash.com/photo-1603796846097-bee99e4a601f | A person writing notes while reading terms | 800 x 600 |
| `services/renewals.html` | What to review | https://images.unsplash.com/photo-1595126731003-755959b6baf8 | A pen resting on a printed document ready for review | 800 x 900 |
| `services/insurance-review.html` | Hero | https://images.unsplash.com/photo-1556909114-f6e7ad7d3136 | A couple sitting with an advisor and going through their policies | 1000 x 1100 |
| `services/insurance-review.html` | What happens after the review | https://images.unsplash.com/photo-1654931799020-ce7cf3f4a2c7 | A black spiral notebook with the word PLAN on the cover | 800 x 600 |
| `services/advisor-support.html` | Hero | https://images.unsplash.com/photo-1603714228681-b399854b8f80 | A support advisor wearing a headset, ready to take a call | 1200 x 900 |
| `services/advisor-support.html` | How an advisor helps | https://images.unsplash.com/photo-1758518731462-d091b0b4ed0d | People signing an agreement at a table | 800 x 600 |
| `services/advisor-support.html` | How an advisor helps | https://images.unsplash.com/photo-1695388474402-ed805a890d8d | A woman reading through a paper at a table | 800 x 600 |
| `services/advisor-support.html` | How an advisor helps | https://images.unsplash.com/photo-1751346914991-0e42cd7547f3 | A fountain pen ready to fill in a form | 800 x 600 |
| `services/advisor-support.html` | How an advisor helps | https://images.unsplash.com/photo-1712159018726-4564d92f3ec2 | A support advisor wearing a headset at a computer | 800 x 600 |
| `services/risk-management-services.html` | Hero | https://images.unsplash.com/photo-1737874960921-d1205a4f55da | Two men in safety vests and hard hats inspecting a site | 1000 x 1100 |
| `services/risk-management-services.html` | Overview | https://images.unsplash.com/photo-1712640379137-6d2532f887a7 | A red fire extinguisher hanging on a wall | 800 x 700 |
| `services/risk-management-services.html` | Closing call to action | https://images.unsplash.com/photo-1688380692117-63178554d76d | A group of people talking around a laptop | 800 x 700 |
| `services/claims-consultancy.html` | Hero | https://images.unsplash.com/photo-1549923746-c502d488b3ea | Two professionals discussing a commercial claim in a meeting | 1000 x 1000 |
| `resources/index.html` | Hero | https://images.unsplash.com/photo-1427504494785-3a9ca7044f45 | A person walking down a quiet library aisle between tall shelves of books | 1600 x 700 |
| `resources/index.html` | Latest articles | https://images.unsplash.com/photo-1660890694842-0163c693099f | A person reading a newspaper | 800 x 600 |
| `resources/index.html` | Closing call to action | https://images.unsplash.com/photo-1600427652630-f97cc4db10cd | Two women sitting on a sofa in conversation | 800 x 700 |
| `resources/insurance-guides.html` | Hero | https://images.unsplash.com/photo-1497633762265-9d179a990aa6 | A neat stack of books on a table, representing a shelf of insurance guides | 1200 x 900 |
| `resources/insurance-guides.html` | How to use the guides | https://images.unsplash.com/photo-1514369118554-e20d93546b30 | A woman writing notes in a book | 800 x 700 |
| `resources/insurance-guides.html` | Buyer checklist | https://images.unsplash.com/photo-1754548930574-6a995e5eb5a7 | A hand marking off items on a checklist | 800 x 900 |
| `resources/articles.html` | Hero | https://images.unsplash.com/photo-1457369804613-52c61a468e7d | Many open books laid out side by side, ready to read | 1200 x 900 |
| `resources/articles.html` | How we write | https://images.unsplash.com/photo-1515378791036-0648a3ef77b2 | A person writing on a laptop | 800 x 700 |
| `resources/articles.html` | Closing call to action | https://images.unsplash.com/photo-1573167507387-6b4b98cb7c13 | People talking around a conference table | 800 x 700 |
| `resources/article-details.html` | Hero | https://images.unsplash.com/photo-1503387762-592deb58ef4e | A person writing in a notebook while reading a printed policy document | 1000 x 1100 |
| `resources/article-details.html` | Closing call to action | https://images.unsplash.com/photo-1444427169197-de497742b62d | Reading glasses resting on printed pages | 800 x 700 |
| `resources/faq.html` | Hero | https://images.unsplash.com/photo-1766066014237-00645c74e9c6 | Two colleagues looking at a laptop together and talking through a question | 1000 x 1000 |
| `resources/faq.html` | Closing call to action | https://images.unsplash.com/photo-1702669010463-3f2088abc0e9 | A smiling woman wearing a headset, ready to answer questions | 800 x 700 |
| `resources/policyholder-rights.html` | Hero | https://images.unsplash.com/photo-1664463760781-f159dfe3af30 | People signing papers together at a table | 1000 x 1100 |
| `resources/policyholder-rights.html` | Each right explained | https://images.unsplash.com/photo-1758523419155-9436f8715a94 | A woman reading a document at her kitchen table | 800 x 600 |
| `resources/fraud-awareness.html` | Hero | https://images.unsplash.com/photo-1576091160399-112ba8d25d1d | Hands holding a smartphone that is showing an incoming message | 1600 x 800 |
| `resources/fraud-awareness.html` | Check that a broker is registered | https://images.unsplash.com/photo-1768839722988-91767bb82b10 | A padlock and keys resting on a computer keyboard | 800 x 700 |
| `company/about.html` | Hero | https://images.unsplash.com/photo-1556761175-5973dc0f32e7 | Colleagues working together in a bright office | 1000 x 1100 |
| `company/about.html` | What we do | https://images.unsplash.com/photo-1521737604893-d14cc237f11d | People meeting around a table to talk through insurance options | 800 x 600 |
| `company/about.html` | Values | https://images.unsplash.com/photo-1758873269035-aae0e1fd3422 | A team working together around a whiteboard in an office | 800 x 1000 |
| `company/about.html` | Office block | https://images.unsplash.com/photo-1497366216548-37526070297c | A bright office with desks where customers can meet an advisor | 800 x 700 |
| `company/why-us.html` | Hero | https://images.unsplash.com/photo-1758518730384-be3d205838e8 | Two people in an advisory meeting going through insurance papers | 1200 x 900 |
| `company/why-us.html` | Honest reasons | https://images.unsplash.com/photo-1714974528737-3e6c7e4d11af | A group of people talking around a table | 800 x 600 |
| `company/why-us.html` | Honest reasons | https://images.unsplash.com/photo-1631651693480-97f1132e333d | Papers and a pen laid out on a wooden table | 800 x 600 |
| `company/why-us.html` | Honest reasons | https://images.unsplash.com/photo-1587560699334-bea93391dcef | A desk phone ready for customer calls | 800 x 600 |
| `company/why-us.html` | Honest reasons | https://images.unsplash.com/photo-1565371767810-ef913a6c8315 | Indian rupee banknotes in close-up | 800 x 600 |
| `company/why-us.html` | Questions to ask any intermediary | https://images.unsplash.com/photo-1754039985008-a15410211b67 | Someone ticking off items on a checklist | 800 x 900 |
| `company/partners.html` | Hero | https://images.unsplash.com/photo-1521791136064-7986c2920216 | Two people shaking hands to close a business agreement | 1600 x 700 |
| `company/partners.html` | More than one insurer | https://images.unsplash.com/photo-1486406146926-c627a92ad1ab | Glass office towers rising above a city street | 800 x 700 |
| `company/careers.html` | Hero | https://images.unsplash.com/photo-1552664730-d307ca884978 | A team workshop with notes on a wall and colleagues planning together | 1600 x 800 |
| `company/careers.html` | Culture | https://images.unsplash.com/photo-1758876203342-fc14c0bba67c | Two colleagues working on a project together at a desk | 800 x 700 |
| `company/careers.html` | Closing call to action | https://images.unsplash.com/photo-1758691737584-a8f17fb34475 | A group of colleagues celebrating a success in the office | 800 x 700 |
| `company/contact.html` | Hero | https://images.unsplash.com/photo-1559136555-9303baea8ebd | A bright meeting room in an office where customers can meet an advisor | 1000 x 1100 |

## 10. Forms

The callback form (every page) and the contact enquiry form check the name, a 10 digit Indian mobile number, the email, the topic and the consent tick, then show a thank-you message. They do not send data anywhere yet. To connect a form service, set `FORM_ENDPOINT` at the top of `assets/js/main.js`, and update the Privacy Policy to name the service.

## 11. Libraries

Bootstrap 5.3.3, Bootstrap Icons 1.11.3, Font Awesome Free 6.5.2, AOS 2.3.4, GSAP 3.12.5 with ScrollTrigger. Google Fonts: DM Sans and Golos Text.

## 12. Before going live

- Replace every placeholder and picture, and hide the theme switcher.
- Have the legal pages reviewed by a qualified legal professional (the Privacy Policy is marked as a draft).
- Verify the regulatory facts quoted on the site (IRDAI timelines, Ombudsman limits, Bima Bharosa contacts, product names) against the current IRDAI rules.
- Publish insurer names and logos only for confirmed tie-ups.
- Point your host's "not found" page to `404.html`.
