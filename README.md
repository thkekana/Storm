# The Bag Vault website MVP

A responsive, dependency-free front-end prototype for a two-sided designer-bag leasing marketplace.

## Included journeys

- Personal members can browse, filter and save bags; compare membership plans; choose dates; and create a mock reservation.
- Professional clients can source bags for editorial, advertising, film and television and start a project brief.
- Providers can estimate earnings and submit a bag for appraisal, including consent for professional use.
- Shared UI includes search, wishlists, sign-in, responsive navigation, product details and a persistent reservation bag.

## Run locally

From this folder:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

The site can also be opened directly through `index.html`, although a local server is recommended.

## Current implementation boundary

This is a working front-end MVP using realistic mock inventory. Authentication, KYC, payments, live availability, quotes, image uploads, email notifications and database persistence need backend services before production launch. Product imagery and web fonts currently load from public remote sources.
