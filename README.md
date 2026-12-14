# SparkClean Home Services

SparkClean is a front-end website prototype for a home cleaning business in the Philippines. Open `index.html` in a modern browser to run the complete demo offline. Keep `styles.css`, `js/`, and `assets/` beside it. For a shared preview, serve the same folder from a static web host.

## Demo walkthrough

1. Open **Cleaning Services** to compare all six packages. **Book This Service** fills in the selected package.
2. Open **Pricing** to see an itemized quote as you change the service, floor area, city, or add-ons. **Continue to Booking** carries those choices into the booking form.
3. Enter fictional information and submit the booking. The confirmation shows its reference, service, estimated total, and preferred schedule in Philippine time.
4. Open **Track Booking** and use `SC-DEMO-1042` or the reference you just created. Open **Admin Dashboard Preview** in the footer to change a demo booking status. The tracker reflects that change in the same tab.
5. Try the **Services**, **Pricing**, **Service Areas**, and **Agents** tabs in admin. Saved demo changes carry through to the public pages in the same tab. Reload to restore the sample catalog and bookings.

The admin route is `index.html#/demo/admin`. Pricing and tracking live at `index.html#/pricing` and `index.html#/tracking`.

## Editable data

- `js/data.js` defines the business name, contact placeholders, and demo services, prices, fees, add-ons, agents, schedules, and bookings.
- `js/app.js` contains the page views, sample reviews, and form behavior.
- `styles.css` contains the design tokens, component styles, and responsive layouts.
- `assets/` contains the logo placeholder and the seven local photography files.

The estimate uses `max(floor area × rate, service minimum) + travel fee + add-on fees`. Move-In / Move-Out Cleaning uses a sample rate of ₱95/sqm and a ₱3,000 minimum. Post-Construction Cleaning uses a sample rate of ₱145/sqm and a ₱4,500 minimum. Quotes use centavo precision.

The browser keeps only the demo booking reference, selected service, preferred schedule, estimate, and status in memory. Names, phone numbers, emails, addresses, and instructions are excluded from generated booking records. The contact form simulates a submission and clears the form.

The `demoApi` adapter and the shared `estimate` function are the integration points for a future Node.js and Express service. In that implementation, Express can validate inputs and calculate authoritative quotes against the current MySQL catalog, create bookings, and expose authenticated admin operations. The prototype uses in-memory records and settings throughout.

## Image generation

The bundled WebP photos were created with the built-in ImageGen tool. `assets/hero.webp` uses the hero photograph. `assets/regular.webp`, `assets/general.webp`, `assets/deep.webp`, `assets/premium.webp`, `assets/move.webp`, and `assets/post.webp` are individual crops from the service photo sheet.

<details>
<summary>Prompts used for the original images</summary>

**Hero**

> Use case: photorealistic-natural. Create one landscape 4:3 editorial photograph for the right half of SparkClean, a premium Filipino home cleaning website. Camera at eye level, showing a friendly Filipino woman professional in her early thirties working naturally with a folded teal microfiber cloth on a light oak coffee table, with a small cream cleaning caddy and two unbranded spray bottles on the right edge of the table. She wears a plain ink-navy polo and slate-teal apron, hair neatly tied, eyes looking at the cloth, small candid smile, no gloves. In a bright upscale but relatable Manila condo living room with creamy linen sofa and tan cushions, a warm oak table, a green broad-leaf plant, soft sheer linen windows, off-white walls, and daylight falling naturally from the right. Framing chest-to-thigh and with enough room above head, off-center cleaner near right middle while showing sofa to left. Include the cleaning cloth and table in lower center, keep strong natural visual hierarchy. Real skin texture, high-end architectural lifestyle photography, natural depth, warm daylight with subdued teals and neutral linens, premium restrained color grade. No writing, logos, badges or watermarks; no graphic layout, single scene.

**Service photo sheet**

> Use case: photorealistic-natural. Editorial image sheet for six separate service photos intended to be cropped into tiles. Produce a landscape image exactly divided into three equal columns and two equal rows, with clean hard edges, no gutters, no frames, no text or logos. Each tile must be a complete independent photograph with focal subject comfortably centered, no element crossing the edges, soft window light, contemporary Manila condo interiors, consistent palette of cream, subtle green, pale oak, warm whites with blue-green accents. TOP LEFT: inviting spotless living room with warm beige sofa, pillow and oak table, daylight from window, no person. TOP MIDDLE: immaculate ivory and warm oak kitchen, sink and a little plant, no person. TOP RIGHT: gloved hand using blue microfiber cloth to wipe a ceramic bathroom basin with simple chrome hardware and shower beyond. BOTTOM LEFT: sunny hotel-like bedroom with fresh white linens, warm oak and pale green accents, no person. BOTTOM MIDDLE: empty sunlit new condo living room ready to move into, light timber floor, door and one clean cardboard box. BOTTOM RIGHT: professional compact teal-gray wet/dry vacuum and cleaning brushes in a newly renovated room. Authentic premium real estate and commercial photography, single exposure per panel, natural details.

</details>
