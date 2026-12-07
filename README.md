# Michelle Loughlin - Intuitive Eating & Wellbeing

A responsive static website with Home, About Me, Programmes & Services (`offerings.html`), Corporate Wellbeing, Contact, and one-to-one Booking pages. Open `index.html` to preview it. No installation or build is needed.

The supplied visitor-facing copy is organised by page, with repeated passages consolidated. Planning advice, suggested future product ranges, image-search titles, and launch strategy notes are not published. The soft pink palette, serif typography, photo placeholders, cards and split layouts are retained. New professional credentials and experience figures are reproduced from Michelle's supplied copy, not independently verified.

## Connect booking and payment

Edit `site-config.js` and replace the empty strings with your public HTTPS URLs:

- `microsoftBookingsUrl`: the published Microsoft Bookings scheduling link for **one-to-one support only**, including the free discovery call described in the supplied copy. Configure the individual service, discovery call, availability, session details, and confirmation instructions in Microsoft Bookings. Use a page with only individual services; do not include group sessions or corporate talks. Discovery calls do not require payment.
- `revolutPaymentUrl`: your Revolut payment link suitable for your business and services. Confirm the service and fee with the customer before asking them to pay.

Until a link is configured, that service displays an explicit unavailable message. Invalid links display an error rather than an active button. Links open the provider in a new tab. The website itself does not collect booking requests or card information, verify payments, or reconcile payments with appointments.

## Group sign-ups and corporate enquiries

- Corporate talk links open an email addressed to `michelleloughlin54@gmail.com` with a corporate enquiry subject.
- Ditch Dieting has an interest form on `offerings.html#group-signup`. It requires a name and valid email, with an optional message, and opens an encoded, prefilled programme-interest email to the same address. Visitors must review and send the draft themselves. It does not automatically submit a registration or reserve a place.
- Nutrition & Wellbeing Resources are marked coming soon. The mailing list CTA opens an explicit email request, not an automatic subscription. No future products are presented as available to buy.
- An email app or configured mail handler is required. A visible email address/link provides a manual fallback, including when JavaScript is disabled. The website does not store form data or ask for health information.

## Photos and launch

The botanical artwork and portrait areas are illustrative placeholders, not photos of Michelle. To add photos, replace each `.photo-space` illustration with an `<img>` using a local image path and descriptive alt text. Style the image with `width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0;` and remove the placeholder caption and wrapper `role`/`aria-label`.

Upload all HTML, CSS, and JavaScript files together to a static host with HTTPS. Before publishing, add real photos, connect and test both provider links, confirm the service descriptions and qualifications, publish fees and applicable cancellation/payment terms, and provide appropriate privacy information for your business. No prices, contact details, testimonials, or professional registration claims have been invented.
