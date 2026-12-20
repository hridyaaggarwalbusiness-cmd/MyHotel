# Auriga Resorts

The admin runs at https://gm-resorts-admin.web.app. The visitor demo uses synthetic data in memory. Refreshing or choosing Reset demo discards edits. Keep personal information out of the demo.

## Getting started

1. Choose **Staff sign in** and use the existing approved Firebase email and password. Sessions expire after 30 minutes of inactivity in the panel. Sign out before leaving a shared computer.
2. Review **Room types**, then add each physical room in **Room board**. Configure rates and capacity before accepting bookings. The demo’s 32 rooms are examples. No sample data is copied into live collections.
3. Review incoming records under **Enquiries** and **Messages**. Convert an enquiry into a reservation, assign a room and check the nightly rate. Rates use the average of applicable dates with the departure day excluded. Check-in requires a ready room. Settle the folio before checkout, which marks the room dirty.
4. Use **Payments & folios** to record payments collected elsewhere. Post a refund to reverse a payment. Never enter payment credentials or full card numbers. The printed folio is a stay summary. It does not calculate GST or replace a statutory tax invoice.
5. Use **Team access** to grant a role to an existing Firebase email/password user by UID. Verify the UID against Firebase Authentication. Suspend users here when they leave. The owner account is protected from changes in the panel.

## Access and records

| Role | Capabilities |
| --- | --- |
| Owner | All modules, including staff assignments |
| Manager | Front office, housekeeping, reports, content, rates and activity |
| Reception | Guest records, bookings, payments, dining, events and operational updates |
| Housekeeping | Room status, assignments, service desk and supplies |

The app retains the shared Firestore collections for rooms, property details, gallery, images, enquiries and messages. Property content can be visible to other sites reading those collections. The two Auriga public sites retain their demonstration forms and independent menus. Use HTTPS image URLs for live changes. There is no Cloud Storage bucket configured. Dining venues, service labels and currency are defined in src/model.ts. Dates use India time.

The audit view shows the last 250 in-app writes. Financial entries are append-only in the client rules. Exports can contain personal data. Limit access to downloads and keep guest information out of operational notes visible to housekeeping. This implementation assumes trusted staff. Financial validation, conflict detection and audit creation run in the app with Firestore transactions. Enforce these invariants in a server API if staff clients are untrusted or additional writing integrations are introduced. The app subscribes to accessible collections in full except for the audit log. Plan archival and server-side paging before scaling. External channel synchronisation, payment processing and outbound messaging are outside this release.

## Release and checks

Use Node 22 or newer. From admin, run `npm ci`, `npm run build`, and `npm run preview`. For development use `npm run dev -- --mode production` with the Firebase web configuration. The app must never contain service account keys.

Keep deployments scoped to `firebase deploy --only hosting:gm-resorts-admin --project gm-resorts-hanumangarh` from admin. The repository's older automated deployment can publish more than one website. Review the workflow before merging. Rules live at the repository root. Before installing them in another project, provision aurigaStaff/{uid} with uid, name, role Owner and status Active via a trusted project administrator. Run the Firestore emulator for demo-auriga on 127.0.0.1 port 8765 with the repository rules, then run `node admin/check-access.cjs` from the repository root.

## Design references

The property workflows draw on [Cloudbeds PMS](https://www.cloudbeds.com/property-management-system/) and [Mews PMS](https://www.mews.com/en/products/property-management-system). Access control and conflict handling follow [Firebase rule conditions](https://firebase.google.com/docs/firestore/security/rules-conditions) and [Firestore transactions](https://firebase.google.com/docs/firestore/manage-data/transactions).
