// Saves your subscribers to subscribers.csv (open it in Excel or import it into Mailchimp, Brevo, Buttondown...).
// Usage: SANITY_PROJECT_ID=xxxx SANITY_TOKEN=yyyy node scripts/export-subscribers.mjs
import {writeFileSync} from "node:fs"
const {SANITY_PROJECT_ID: id, SANITY_TOKEN: token, SANITY_DATASET: ds = "production"} = process.env
if (!id || !token) { console.log("Set SANITY_PROJECT_ID and SANITY_TOKEN first (see README)."); process.exit(1) }
const q = '*[_type=="subscriber"]|order(subscribedAt desc){email,status,subscribedAt,source}'
const r = await fetch(`https://${id}.api.sanity.io/v2024-01-01/data/query/${ds}?query=${encodeURIComponent(q)}`, {headers: {Authorization: "Bearer " + token}})
if (!r.ok) { console.log("Sanity said", r.status); process.exit(1) }
const rows = (await r.json()).result
const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`
writeFileSync("subscribers.csv", ["email,status,subscribed_at,signed_up_on", ...rows.map((x) => [x.email, x.status, x.subscribedAt, x.source].map(cell).join(","))].join("\n"))
console.log(`Saved ${rows.length} subscribers to subscribers.csv`)
