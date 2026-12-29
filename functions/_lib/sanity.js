// Small helpers for talking to Sanity from Cloudflare Pages Functions (runs on the server, never in the browser).
const base = (env) => `https://${env.SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data`
const ds = (env) => env.SANITY_DATASET || "production"
const auth = (env) => ({Authorization: "Bearer " + env.SANITY_WRITE_TOKEN})

export async function query(env, groq, params = {}) {
  const u = new URL(`${base(env)}/query/${ds(env)}`)
  u.searchParams.set("query", groq)
  for (const [k, v] of Object.entries(params)) u.searchParams.set("$" + k, JSON.stringify(v))
  const r = await fetch(u, {headers: auth(env)})
  if (!r.ok) throw new Error("Sanity query failed: " + r.status)
  return (await r.json()).result
}

export async function mutate(env, mutations) {
  const r = await fetch(`${base(env)}/mutate/${ds(env)}`, {
    method: "POST",
    headers: {...auth(env), "content-type": "application/json"},
    body: JSON.stringify({mutations}),
  })
  if (!r.ok) throw new Error("Sanity write failed: " + r.status)
}

export const json = (o, status = 200) =>
  new Response(JSON.stringify(o), {status, headers: {"content-type": "application/json", "cache-control": "no-store"}})

export const sameOrigin = (req) => {
  const o = req.headers.get("origin")
  return !o || o === new URL(req.url).origin
}

export async function readBody(req) {
  const t = req.headers.get("content-type") || ""
  if (t.includes("json")) return await req.json()
  return Object.fromEntries((await req.formData()).entries())
}

export const configured = (env) => Boolean(env.SANITY_PROJECT_ID && env.SANITY_WRITE_TOKEN)
// IDs with a dot are private in Sanity: anonymous visitors cannot read them, only signed-in team members and your token.
export const privateId = (prefix) => `${prefix}.${crypto.randomUUID()}`
