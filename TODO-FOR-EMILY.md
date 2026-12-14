# Launch checklist: moving emilyprebleauctions.com off Wix

The full plan, with the reasoning behind each step, is the **EPA Website: Wix to Vercel Migration Plan** doc in the project. This is the short version.

## Anytime: turn on Resource Library lead emails (10 min)

The library's access-code page is now a quick form (name, organization, gala date, email). The guide opens the moment someone submits, and the lead is emailed to you.

1. Create a free account at [resend.com](https://resend.com) using the inbox where you want leads.
2. **API Keys** > **Create API Key**. Copy it (starts with `re_`).
3. In Vercel > this project > **Settings** > **Environment Variables**, add `RESEND_API_KEY` (your key) and `LEAD_TO_EMAIL` (the same inbox).
4. Redeploy. Each lead arrives as "Library lead: Organization (Gala month)".

Until emilyprebleauctions.com is verified in Resend (Resend > Domains, then add the records it shows in Wix DNS), leads can only go to the email on your Resend account. Every lead is also saved in Vercel's function logs, so none are lost.

## Before cutover

- [ ] Review every page on the pull request's preview link, on phone and desktop.
- [ ] Send a test inquiry through the HoneyBook form on Services and on Contact. Confirm both land in HoneyBook.
- [ ] Add DKIM and DMARC for your Google Workspace email in Wix DNS (Google Admin > Apps > Gmail > Authenticate email). Safe to do anytime.
- [ ] Export anything you want to keep from Wix: form submissions, contacts, images.
- [ ] In Vercel, add `emilyprebleauctions.com` and `www.emilyprebleauctions.com` to this project. Set www as primary.
- [ ] Two days before: in Wix DNS, lower the TTL on the apex A records and the www CNAME to 300.

## Cutover day (about 30 minutes)

Do these in this order. The DNS change has to come first: once the pull request merges, the guides subdomain starts redirecting to www, so www must already point at Vercel.

1. In Wix DNS, replace the three apex A records with the value Vercel shows (today `76.76.21.21`), and the www CNAME with the value Vercel shows. **Do not touch MX, SPF, or the guides record.**
2. Wait until Vercel shows both domains as valid with SSL.
3. Merge the launch pull request.
4. Test: every page, `/blank-1` and `/inquiry-services-page` redirect, an old guides link, a test inquiry, and an email to yourself.
5. In Google Search Console and Bing Webmaster Tools: confirm still verified, submit `sitemap.xml`, and request indexing for Home, FAQ and Service Areas.

**Rollback:** put the Wix values back (A records `185.230.63.107`, `185.230.63.171`, `185.230.63.186`; www CNAME `cdn3.wixdns.net`). With the TTL at 300, Wix is back in about five minutes.

## After launch

- [ ] Weekly for a month: check Search Console for 404s and ask Claude to add a redirect for each.
- [ ] Update the website link on Google Business Profile, Instagram, LinkedIn and HoneyBook if needed.
- [ ] After a stable week, raise the TTL back to 3600.
- [ ] After 30 stable days, cancel the Wix Premium plan. Keep the domain registration.
- [ ] Before July 2027 (domain renewal), consider transferring the domain from Wix to Cloudflare or Vercel.
