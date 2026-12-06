// Request-a-demo form → sales@viewora.software, sent through Resend from our
// own domain like the contact form. (It used to log into the old Gmail
// account over SMTP, but the SMTP settings were never in runtimeConfig, so
// it had no login.)
//
// Env: RESEND_API_KEY, a Resend key with sending access for viewora.software.

const TO = 'sales@viewora.software'
const FROM = 'Viewora Demo Requests <hello@viewora.software>'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;')

// Single line, trimmed and capped: values end up in a header (subject)
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : '')

export default defineEventHandler(async (event) => {
  const b = await readBody(event)

  // Honeypot: real visitors never fill this. Pretend success so bots learn nothing.
  if (clean(b?.website, 200)) return { success: true }

  const name = clean(b?.name, 100)
  const phone = clean(b?.phone, 20).replace(/[^\d+]/g, '')
  const email = clean(b?.email, 120)
  const business = clean(b?.business, 120)
  const type = clean(b?.type, 40)
  const city = clean(b?.city, 80)
  const note = typeof b?.note === 'string' ? b.note.trim().slice(0, 1000) : ''
  const consent = b?.consent === true
  const consentText = clean(b?.consentText, 400)

  if (name.length < 2 || phone.replace(/\D/g, '').length < 9 || !consent) {
    throw createError({ statusCode: 400, statusMessage: 'Name, phone and consent are required' })
  }
  if (email && !/^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid email' })
  }

  const { resendApiKey } = useRuntimeConfig()
  if (!resendApiKey) {
    console.error('[request-demo] RESEND_API_KEY is not set')
    throw createError({ statusCode: 500, statusMessage: 'Could not send request' })
  }

  const rows: [string, string][] = [
    ['Name', name], ['Phone', phone], ['Email', email || '-'], ['Business', business || '-'],
    ['Type', type || '-'], ['City', city || '-'], ['Note', note || '-'],
    ['Consent', `${new Date().toISOString()} - "${consentText}"`],
  ]

  try {
    await $fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${resendApiKey}` },
      body: {
        from: FROM,
        to: [TO],
        ...(email ? { reply_to: email } : {}),
        subject: `[Demo request] ${name} (${phone})`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
        html: rows.map(([k, v]) => `<p><strong>${k}:</strong> ${esc(v).replace(/\n/g, '<br>')}</p>`).join(''),
      },
    })
    return { success: true }
  } catch (e) {
    console.error('[request-demo] Resend error:', e)
    throw createError({ statusCode: 500, statusMessage: 'Could not send request' })
  }
})
