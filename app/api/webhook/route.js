import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

/**
 * POST /api/webhook
 *
 * Receives Stripe webhook events. Signature is verified against
 * STRIPE_WEBHOOK_SECRET. Add fulfillment logic inside the switch block.
 *
 * To test locally: stripe listen --forward-to localhost:3000/api/webhook
 */
export async function POST(request) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  let event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (error) {
    console.error('[/api/webhook] Signature verification failed:', error.message)
    return new Response(`Webhook error: ${error.message}`, { status: 400 })
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object
      // TODO: mark order as fulfilled, decrement stock in Sanity, send confirmation email, etc.
      console.log('[webhook] checkout.session.completed', session.id)
      break
    }

    default:
      // Unhandled event types are safe to ignore
      break
  }

  return new Response(null, { status: 200 })
}
