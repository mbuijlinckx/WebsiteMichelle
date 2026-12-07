# Michelle Loughlin - Intuitive Eating & Wellbeing

A responsive static website with Home, About Me, Programmes & Services (`offerings.html`), Corporate Wellbeing, Contact, and one-to-one Booking pages. Open `index.html` to preview it. No installation or build is needed.

The supplied visitor-facing copy is organised by page, with repeated passages consolidated. Planning advice, suggested future product ranges, image-search titles, and launch strategy notes are not published. The palette uses deep forest green, muted blues, soft whites and subtle sage, including the placeholder illustrations. Serif typography, photo spaces, cards and split layouts are retained. New professional credentials and experience figures are reproduced from Michelle's supplied copy, not independently verified.

## Connect booking and payment

Edit `site-config.js` and replace the empty strings with your public HTTPS URLs:

- `microsoftBookingsUrl`: the published Microsoft Bookings scheduling link for **one-to-one support only**, including the free discovery call described in the supplied copy. Configure the individual service, discovery call, availability, session details, and confirmation instructions in Microsoft Bookings. Use a page with only individual services; do not include group sessions or corporate talks. Discovery calls do not require payment.
- `revolutPaymentUrl`: your Revolut payment link suitable for your business and services. Confirm the service and fee with the customer before asking them to pay.

Until a link is configured, that service displays an explicit unavailable message. Invalid links display an error rather than an active button. Links open the provider in a new tab. The website itself does not collect booking requests or card information, verify payments, or reconcile payments with appointments.

## Add Bookings customers to Azure SQL

The integration is not deployed or connected yet. It runs outside the static website:
Microsoft Bookings appointment created -> Power Automate -> Azure SQL stored procedure.
A link click does not add a customer. This flow also receives appointments created
directly in the same Bookings business; it does not identify website referrals.

### Database setup

1. In Azure, open SQL database `databasewebsitemichelle` on server
   `databasemichellewebsite.database.windows.net`.
2. Use an authenticated SQL editor to run `database\customers.sql`. Select the
   database explicitly and execute the batches in order, stopping on any error.
   `GO` is an editor batch separator, not a SQL statement. This is a one-time
   setup; do not rerun it against an existing customers table without reviewing
   the schema.
3. Confirm that `dbo.Customers` and `dbo.GetOrCreateBookingCustomer` exist.

The table stores name, email, optional phone, and creation time in UTC. The
procedure trims and lowercases email and keeps one customer per email address,
including concurrent submissions and flow retries. Existing contact details are
left unchanged on repeat bookings. Shared email addresses represent one record;
using a different email creates a new record. This is a customer list, not an
appointment history or marketing subscription.

### Power Automate setup

1. Confirm that your Bookings account/page supports the Microsoft Bookings
   connector and that you have the required Bookings permissions. The SQL Server
   connector is Premium in Power Automate; verify licensing before proceeding.
2. Create an automated cloud flow with the Microsoft Bookings
   **When an appointment is created** trigger for the relevant Bookings business.
3. Add SQL Server **Execute stored procedure (V2)**. Configure its connection
   securely with the server/database above and select
   `dbo.GetOrCreateBookingCustomer`. Map customer name to `FullName`, customer
   email to `Email`, and customer phone (when supplied) to `Phone`. If the trigger
   returns a customers collection, process each customer separately.
4. Use a dedicated SQL identity with only permission to execute this procedure,
   not administrator credentials. Configure only the network access required
   by your chosen connector connection; do not broadly open the SQL firewall.
5. Add a failure notification for failed/timed-out SQL actions and monitor flow
   run history. Do not discard failures or treat a missing customer email as a
   successful import. Restrict access to run history and enable secure
   inputs/outputs for actions handling personal details where available.
6. Configure the public scheduling URL in `site-config.js` separately. Never
   put SQL credentials or connection strings in website files.

### Verify before enabling for customers

Make a test booking using a test identity you control. Check that the flow
succeeds and exactly one matching row appears in `dbo.Customers`. Book again
with the same email and confirm the row count remains one. Test a new email,
a missing optional phone, and a failed SQL connection (confirm the notification
arrives). Also test trimming/case variants of the same email and simultaneous
submissions to the procedure in a non-production database. These live checks
have not been run from this workspace.

Publish appropriate privacy information explaining the customer-data storage,
purpose, retention, and deletion process before going live. Do not copy health
notes, booking answers, or payment details into this table, or infer marketing
consent from a booking.

## Group sign-ups and corporate enquiries

- Corporate talk links open an email addressed to `michelleloughlin54@gmail.com` with a corporate enquiry subject.
- Ditch Dieting has an interest form on `offerings.html#group-signup`. It requires a name and valid email, with an optional message, and opens an encoded, prefilled programme-interest email to the same address. Visitors must review and send the draft themselves. It does not automatically submit a registration or reserve a place.
- Nutrition & Wellbeing Resources are marked coming soon. The mailing list CTA opens an explicit email request, not an automatic subscription. No future products are presented as available to buy.
- An email app or configured mail handler is required. A visible email address/link provides a manual fallback, including when JavaScript is disabled. The website does not store form data or ask for health information.

## Photos and launch

The botanical artwork and portrait areas are illustrative placeholders, not photos of Michelle. To add photos, replace each `.photo-space` illustration with an `<img>` using a local image path and descriptive alt text. Style the image with `width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0;` and remove the placeholder caption and wrapper `role`/`aria-label`.

Upload all HTML, CSS, and JavaScript files together to a static host with HTTPS. Before publishing, add real photos, connect and test both provider links, confirm the service descriptions and qualifications, publish fees and applicable cancellation/payment terms, and provide appropriate privacy information for your business. No prices, contact details, testimonials, or professional registration claims have been invented.
