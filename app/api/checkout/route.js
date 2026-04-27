import Stripe from 'stripe'

/**
 * POST /api/checkout
 *
 * Body: { lineItems: [{ productId, title, price, quantity }] }
 * Creates a Stripe Checkout Session and returns { url }.
 *
 * When STRIPE_SECRET_KEY is not set (local development without credentials),
 * skips Stripe and returns the success URL directly so the cart flow is
 * fully testable without a Stripe account.
 */
export async function POST(request) {
  const { lineItems } = await request.json()

  if (!lineItems?.length) {
    return Response.json({ error: 'No line items provided' }, { status: 400 })
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  // ── Local dev mock ────────────────────────────────────────────────────
  if (!process.env.STRIPE_SECRET_KEY) {
    console.log('[/api/checkout] No STRIPE_SECRET_KEY — returning mock success URL')
    console.log('[/api/checkout] Line items:', JSON.stringify(lineItems, null, 2))
    return Response.json({ url: `${siteUrl}/shop/success?mock=1` })
  }

  // ── Live Stripe Checkout ──────────────────────────────────────────────
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    const stripeLineItems = lineItems.map((item) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: item.title,
          metadata: { sanityProductId: item.productId },
        },
        // Stripe expects amounts in the smallest currency unit (cents)
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }))

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: stripeLineItems,
      success_url: `${siteUrl}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/shop/cancel`,
    })

    return Response.json({ url: session.url })
  } catch (error) {
    console.error('[/api/checkout]', error)
    return Response.json({ error: error.message }, { status: 500 })
  }
}
