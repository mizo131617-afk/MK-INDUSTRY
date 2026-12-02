# MK-INDUSTRY

A responsive e-commerce frontend starter for a school-collection shop.

## Included
- Responsive homepage and product catalogue
- Product search and category filters
- Shopping cart with quantity controls
- Bronze (5%), Silver (10%), and Gold (20%) membership calculations
- Elevator Pass options and separate VIP Pass product
- Clear cash-at-school messaging
- Checkout intentionally disabled until a secure backend is connected

## Important status
This is a **frontend starter**, not a live ordering system yet. The checkout dialog clearly explains that orders are not submitted or stored. Do not advertise the site as accepting real orders until the backend is implemented and tested.

No online payment functionality, payment gateway, or card-data collection is included.

## Run locally
Open `index.html` in a browser, or use a local development server.

## Upload to GitHub
1. Open your `MK-INDUSTRY` repository.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `style.css`, `app.js`, `README.md`, and the `assets` folder.
4. Commit the changes.

## Next backend steps
1. Create Supabase tables for products, orders, and order items.
2. Configure Row Level Security (RLS) policies.
3. Create a server-side order endpoint that re-checks prices and stock.
4. Add protected admin authentication and authorization.
5. Configure email notifications through a server-side provider.
6. Test order creation, email delivery, admin permissions, and customer-data isolation.

Never put a Supabase `service_role` key, email-provider secret, or admin password in frontend JavaScript. Use environment variables on a trusted server or serverless function.

## Product notes
- Mystery Sweet Box: contents are a surprise and may be worth more or less than AED 20.
- VIP Pass: standard AED 350, shown at AED 315 after the specified 10% reduction.
- Elevator Pass: separate from VIP Pass; options and durations are shown independently.
- All access-related products are subject to formal school authorization. The website does not grant access rights.
- Membership discount is applied once to the cart subtotal; the VIP Pass's listed AED 315 price is its already-discounted price, so do not stack another discount on it in a production checkout without an explicit business rule.
