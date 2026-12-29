import {mutate, json, sameOrigin, readBody, configured, privateId} from "../_lib/sanity.js"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const clip = (s, n) => String(s || "").trim().slice(0, n)

export async function onRequestPost({request, env}) {
  try {
    if (!configured(env)) return json({ok: false, error: "The contact form is not set up yet."}, 500)
    if (!sameOrigin(request)) return json({ok: false, error: "Not allowed."}, 403)
    const d = await readBody(request)
    if (d._gotcha || d.website) return json({ok: true}) // hidden spam trap field
    const email = clip(d.email, 254).toLowerCase()
    const name = clip(d.name, 120), message = clip(d.message, 5000)
    if (!name || !message || !EMAIL.test(email)) return json({ok: false, error: "Please fill in your name, a valid email and a message."}, 400)
    await mutate(env, [{create: {_id: privateId("messages"), _type: "message", name, email, topic: clip(d.topic, 80), message, receivedAt: new Date().toISOString(), status: "new"}}])
    return json({ok: true, message: "Message sent. We will reply within two working days."})
  } catch (e) {
    console.error(e)
    return json({ok: false, error: "Something went wrong. Please try again later."}, 500)
  }
}

export const onRequest = () => json({ok: false, error: "Use POST."}, 405)
