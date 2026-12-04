# Michelle Loughlin - Intuitive Eating & Wellbeing

A responsive static website with Home, About Michelle, Offerings, and Booking pages. Open `index.html` to preview it. No installation or build is needed.

## Connect booking and payment

Edit `site-config.js` and replace the empty strings with your public HTTPS URLs:

- `microsoftBookingsUrl`: the published Microsoft Bookings scheduling page. Configure the three services, availability, service details, and confirmation instructions in Microsoft Bookings.
- `revolutPaymentUrl`: your Revolut payment link suitable for your business and services. Confirm the service and fee with the customer before asking them to pay.

Until a link is configured, that service displays an explicit unavailable message. Invalid links display an error rather than an active button. Links open the provider in a new tab. The website itself does not collect booking requests or card information, verify payments, or reconcile payments with appointments.

## Photos and launch

The botanical artwork and portrait areas are illustrative placeholders, not photos of Michelle. To add photos, replace each `.photo-space` illustration with an `<img>` using a local image path and descriptive alt text. Style the image with `width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0;` and remove the placeholder caption and wrapper `role`/`aria-label`.

Upload all HTML, CSS, and JavaScript files together to a static host with HTTPS. Before publishing, add real photos, connect and test both provider links, confirm the service descriptions and qualifications, publish fees and applicable cancellation/payment terms, and provide appropriate privacy information for your business. No prices, contact details, testimonials, or professional registration claims have been invented.
