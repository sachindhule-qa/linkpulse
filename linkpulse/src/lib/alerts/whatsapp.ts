import twilio from 'twilio'

function getClient() {
  if (!process.env.TWILIO_SID || !process.env.TWILIO_TOKEN) {
    return null
  }
  return twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN)
}

const fromNumber = process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886'

export async function sendWhatsAppDown(phone: string, url: string, time: string) {
  const client = getClient()
  if (!client) {
    console.warn('Twilio not configured — skipping WhatsApp alert')
    return
  }

  const message = `🔴 *SITE DOWN ALERT*\n\n*${url}* is not responding.\n\nDetected at: ${time}\n\nWe'll notify you when it's back online.\n\n_Powered by LinkPulse_`

  await client.messages.create({
    from: fromNumber,
    to: `whatsapp:${phone}`,
    body: message,
  })
}

export async function sendWhatsAppUp(phone: string, url: string, duration: number) {
  const client = getClient()
  if (!client) {
    console.warn('Twilio not configured — skipping WhatsApp alert')
    return
  }

  const message = `✅ *SITE BACK ONLINE*\n\n*${url}* is responding again.\n\nDowntime duration: ${duration} minutes\n\nAll systems normal.\n\n_Powered by LinkPulse_`

  await client.messages.create({
    from: fromNumber,
    to: `whatsapp:${phone}`,
    body: message,
  })
}
