// The founders edit only this file to connect the contact channels.
export const CONFIG = {
  formEndpoint: '/api/contact', // our own Vercel Function (api/contact.js). Empty = use the email fallback
  email: '', // e.g. hola@yourdomain.com. Empty and no endpoint = the form shows the failure message
  whatsapp: '', // digits only with country code, e.g. 573001234567. Empty = WhatsApp buttons are hidden
}
