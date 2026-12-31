# WedPlan — Wedding Planning Platform

[Live website](https://wedplan-client-smoky.vercel.app/) · [Live API](https://wedplan-server-mw75.onrender.com/) · [Client repository](https://github.com/tayeba-sultana/wedplan-client) · [Server repository](https://github.com/tayeba-sultana/wedplan-server)

WedPlan helps couples in Bangladesh compare wedding services, request dates and track replies from vendors. This repository contains the Next.js storefront, account and dashboard pages, and the Better Auth endpoints that issue sessions and API tokens.

## From browsing to booking

1. **Discover services.** The homepage brings together a wedding venue and Nikah-inspired imagery, live category counts, six featured listings when available, planning benefits and a three-step booking guide.
2. **Compare vendors.** Browse Photography, Makeup, Venue, Decor, Catering and Wedding Fashion. Search by keyword, narrow results by location, category or budget in Bangladeshi taka (৳), and sort by price. Filters and pagination stay in the URL so a shortlist can be shared.
3. **Review a listing.** Cards show the vendor, location, price and a View Details action. Sign in to see the full gallery and description. Public results include only active services approved by an administrator.
4. **Request a date.** Customers send the event date, location and an optional message. A request stays pending until the vendor responds or the customer cancels it. A booking request does not charge the customer.

## Dashboards

| Role | Workspace | What the user can do |
| --- | --- | --- |
| Customer | [My dashboard](https://wedplan-client-smoky.vercel.app/dashboard/customer) | Check booking totals and recent activity, review vendor responses and cancel pending requests. |
| Vendor | [Vendor dashboard](https://wedplan-client-smoky.vercel.app/dashboard/vendor) | Create and edit listings, manage availability, accept or reject requests and compare subscription plans. |
| Admin | [Admin dashboard](https://wedplan-client-smoky.vercel.app/dashboard/admin) | Review platform activity, manage account access, moderate listings and search read-only transaction records. |

Email/password and Google sign-in share the same account flow. New users choose Customer or Vendor. Admin access is assigned separately. The application checks the signed-in user's role before rendering a dashboard.

### Photos and profiles

The image picker previews JPEG, PNG, WebP and GIF files up to 5 MB each. Profile pictures are optional and removable. Email signup waits for an authenticated session before uploading a selected picture. Service galleries require one to ten images. Uploads pass through the authenticated Express API, keeping the ImgBB key on the server. The [bundled demo imagery](PHOTOS.md) also works without an image provider.

### Vendor plans

| Plan | Monthly price | Publishing allowance |
| --- | --- | --- |
| Free | ৳0 | Three active services |
| Premium | ৳500 in Stripe test mode | Unlimited active services and a Premium badge while paid |

The protected payment return page checks the API for the matching paid subscription. When Premium expires, the three oldest active services stay published and additional listings are paused.

**Testing scope.** Checkout operates exclusively in Stripe
sandbox mode. A BDT 500 monthly test payment was completed
successfully, and payment verification, Premium activation,
subscription expiration and transaction recording were
confirmed on the deployed application. No real money
was charged.

## Technology

- **Interface** — Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Radix UI, Lucide and Sonner.
- **Authentication** — Better Auth with email/password, Google OAuth, the JWT plugin and a MongoDB adapter.
- **Data** — The Next.js server reads account data from MongoDB. The browser calls the [Express API](https://github.com/tayeba-sultana/wedplan-server/blob/main/API.md) for catalog, booking, profile, moderation and subscription operations.

### Interface and accessibility

The [shadcn configuration](components.json) maps components to [src/components/ui](src/components/ui). The [shadcn Skeleton](https://ui.shadcn.com/docs/components/skeleton) provides route and API loading states. Buttons and inputs retain the WedPlan theme. The homepage loads [Motion](https://motion.dev/docs/inview) from a pinned CDN version and reveals the hero, category links and featured services as they enter the viewport. Reduced-motion preferences skip these effects. Content remains visible without the animation script.

## Local development

Use Node.js 24 and npm. Set up the [server](https://github.com/tayeba-sultana/wedplan-server#local-development) alongside this project. Both processes must use the same MongoDB database.

```sh
git clone https://github.com/tayeba-sultana/wedplan-client.git
cd wedplan-client
npm ci
```

Copy [.env.example](.env.example) to `.env.local`. Replace the placeholders with local values. Only the two `NEXT_PUBLIC_` variables belong in the browser.

```dotenv
BETTER_AUTH_SECRET=<long-random-private-secret>
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
MONGODB_URI=<mongodb-connection-string>
DB_NAME=wedplan
DNS_SERVERS=system
JWT_AUDIENCE=wedplan-api
GOOGLE_CLIENT_ID=<optional-google-client-id>
GOOGLE_CLIENT_SECRET=<optional-google-client-secret>
```

For email-only development, leave both Google variables empty. For Google login, register `http://localhost:3000/api/auth/callback/google` as a redirect URI.

Run `npm run dev` and open [localhost:3000](http://localhost:3000). Start the API on port 5000. The optional server seed supplies the six demo services.

| Command | Purpose |
| --- | --- |
| `npx tsc --noEmit` | Check TypeScript |
| `npm run lint` | Run ESLint |
| `npm run build` | Build the production client |
| `npm start` | Serve the completed build |

For Vercel, use `https://wedplan-client-smoky.vercel.app` for both app URLs and `https://wedplan-server-mw75.onrender.com` for the public API URL. Keep the issuer identical on Render, omit trailing slashes and rebuild after public environment changes.
