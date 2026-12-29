import {query, mutate, json, sameOrigin, readBody, configured, privateId} from "../_lib/sanity.js"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function onRequestPost({request, env}) {
  try {
    if (!configured(env)) return json({ok: false, error: "The newsletter is not set up yet."}, 500)
    if (!sameOrigin(request)) return json({ok: false, error: "Not allowed."}, 403)
    const d = await readBody(request)
    if (d.website) return json({ok: true}) // hidden spam trap field
    const email = String(d.email || "").trim().toLowerCase()
    if (!EMAIL.test(email) || email.length > 254) return json({ok: false, error: "Please enter a valid email address."}, 400)

    const now = new Date().toISOString()
    const found = await query(env, '*[_type=="subscriber" && email==$e][0]{_id,status}', {e: email})
    if (found) {
      if (found.status === "unsubscribed") {
        await mutate(env, [{patch: {id: found._id, set: {status: "subscribed", subscribedAt: now}}}])
        return json({ok: true, message: "Welcome back! You are subscribed again."})
      }
      return json({ok: true, message: "You are already subscribed."})
    }
    let source = "/"
    try { source = new URL(request.headers.get("referer") || request.url).pathname } catch {}
    await mutate(env, [{create: {_id: privateId("subscribers"), _type: "subscriber", email, status: "subscribed", subscribedAt: now, source}}])
    return json({ok: true, message: "Thanks for subscribing!"})
  } catch (e) {
    console.error(e)
    return json({ok: false, error: "Something went wrong. Please try again later."}, 500)
  }
}

export const onRequest = () => json({ok: false, error: "Use POST."}, 405)
