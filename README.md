# Disciples Home Cleaning Services

Disciples Home Cleaning Services is a front-end website prototype for a home cleaning business serving Bulacan, Philippines. Open `index.html` in a modern browser to run the complete demo offline. Keep `styles.css`, `js/`, and `assets/` beside it. For a shared preview, serve the same folder from a static web host.

## Demo walkthrough

1. On the homepage, use the arrows or swipe through the photos. Select a service, location, floor area and duration, then choose **Get Estimate** to continue to the calculator. Open **Cleaning Services** to compare all six packages. **Book This Service** fills in the selected package.
2. Open **Pricing** to see one estimated package price as you change the service, floor area, duration, city or municipality, and add-ons. **Continue to Booking** carries those choices into the booking form.
3. Enter fictional booking details. Use **Choose photos** to attach up to five sample JPG, PNG, or WebP images of the areas that need cleaning, up to 10 MB each. Select any preview to enlarge it, or use × to remove it. Review the address, service, floor area, duration, schedule, photo count and price before submitting.
4. Open **Track Booking** and use `SC-DEMO-1042` or the reference you just created. In the same tab, open **Admin Dashboard Preview** from the footer and select the new booking. The details panel shows the attached previews under **Areas to clean**. Select a photo to enlarge it. Status changes appear in the tracker.
5. Use **Overview** to see the internal costs for a specific booking. Changes in **Pricing** and **Service Areas** apply to new estimates in this tab. Each submitted booking keeps its original price and costs. Reload to restore the sample settings and bookings.

The admin route is `index.html#/demo/admin`. Pricing and tracking live at `index.html#/pricing` and `index.html#/tracking`.

## Service coverage

The service directory and forms cover Bulacan’s four cities and 20 municipalities. The admin can pause and reopen individual locations and edit their public coverage notes. The location list follows the [Provincial Government of Bulacan](https://bulacan.gov.ph/general-info/about-bulacan/) and the [Philippine Statistics Authority](https://psa.gov.ph/classification/psgc/citimuni/0301400000).

## Editable data

- `js/data.js` defines the business name, contact placeholders, and demo services, prices, fees, add-ons, locations, schedules, and bookings.
- `js/app.js` contains the page views, sample reviews, forms, photo picker, and admin gallery. The booking form no longer needs a separate photo script.
- `styles.css` contains the design tokens, component styles, and responsive layouts.
- `assets/` contains the house logo and nine locally hosted JPEG photos.

## Owner walkthrough

In **Admin Dashboard Preview → Pricing**, change staffing or expenses, review the live cost preview, and select **Save Pricing Settings**. Standard package prices use a 40 sqm example with the minimum transport expense and no add-ons. Each service has a fixed profit target in pesos shared by the two durations. Editing either standard price updates the target and its companion price. The minimum permitted price covers all internal costs.

- Three hours defaults to one staff member. Six hours defaults to two. The initial pay per staff member is ₱600 per visit.
- In **Service Areas**, enter a full Grab or inDrive estimate or a direct additional amount. A full fare contributes only the portion above the configured minimum. A direct amount is added to the minimum once. The minimum starts at ₱500. Fare sources are manual labels and the initial amounts are sample data.
- Supplies include a fixed amount per booking plus a service-specific amount per square meter. Other expenses include a fixed amount and selected add-on costs. These are editable sample assumptions.
- The package price equals labor, transportation, supplies and other expenses plus the service’s target profit. The calculator uses centavo precision.

The dashboard is an open demo. Internal amounts appear only in its interface. All prototype code runs locally, so the demo uses sample business figures. A production integration would calculate and authorize access to private amounts on the server.

The prototype keeps demo bookings and their cost snapshots in memory. The service address appears in the live summary while filling out the form. The browser creates smaller local previews with the original filenames and camera metadata removed. The demo simulates the handoff within the current tab. Reloading clears the previews and generated bookings. The form excludes names, phone numbers, email addresses, street addresses, and instructions from generated records. The contact form simulates a submission and clears the form.

The `demoApi` adapter and the shared `estimate` function are the integration points for a future Node.js and Express service. In that implementation, Express can validate inputs and calculate authoritative quotes against the current MySQL catalog, create bookings, and expose authenticated admin operations. The prototype uses in-memory records and settings throughout.

## Website photos

The site uses the nine supplied JPEGs. The original files are unchanged. The .jfif files use .jpg names in the site for consistent delivery on static hosts.

| Website file | Original | Main placement |
| --- | --- | --- |
| home.jpg | images (27).jfif | Homepage |
| care.jpg | images (26).jfif | Why choose us |
| general.jpg | images (25).jfif | General Cleaning |
| post.jpg | images (24).jfif | Post-Construction Cleaning |
| move.jpg | images (23).jfif | Move-In / Move-Out Cleaning |
| deep.jpg | images (22).jfif | Deep Cleaning |
| regular.jpg | images (21).jfif | Regular Cleaning |
| premium.jpg | images (20).jfif | Premium Cleaning |
| team.jpg | cleaning.jpg | About Us |

The supplied post-construction photo carries an Adobe Stock watermark. Replace `assets/post.jpg` with a licensed original for commercial use. Review usage rights for the remaining photographs before commercial publication.
