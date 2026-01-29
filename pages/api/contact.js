export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, message } = req.body || {}
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' })
  }

  // Default receiver is Sean's email; can be overridden with RECEIVER_EMAIL env var
  const receiver = process.env.RECEIVER_EMAIL || 'sean.alvizo@urios.edu.ph'

  // EmailJS config (server-side REST API) - required
  const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID
  const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID
  const EMAILJS_USER_ID = process.env.EMAILJS_USER_ID

  if (!(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_USER_ID)) {
    return res.status(500).json({ error: 'EmailJS not configured. Set EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID and EMAILJS_USER_ID.' })
  }

  try {
    const payload = {
      service_id: 'service_selsr36',
      template_id: 'template_3fpeyzs',
      user_id: 'YOdG2zN_LDkxk-r6C',
      template_params: {
        from_name: name,
        from_email: email,
        message: message,
        to_email: receiver
      }
    }

    console.log('Sending email via EmailJS...')

    const resp = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if (!resp.ok) {
      const txt = await resp.text().catch(() => '')
      console.error('EmailJS error:', resp.status, txt)
      return res.status(500).json({ error: 'Failed to send email (EmailJS).' })
    }

    return res.status(200).json({ message: 'Message sent successfully via EmailJS.' })
  } catch (err) {
    console.error('Mail error:', err.message, err)
    return res.status(500).json({ error: 'Failed to send email.' })
  }
}
