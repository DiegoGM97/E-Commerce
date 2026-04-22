import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res) {
    if (req.method !== 'POST')
        return res.status(405).json({ message: 'Usa POST' })

    try {
        const { items } = req.body

        if (!items || !Array.isArray(items)) {
            throw new Error('El carrito está vacío o no es un array')
        }

        const line_items = items.map((item) => ({
            price_data: {
                currency: 'usd',
                product_data: {
                    name: item.title || 'Producto',
                    images: item.thumbnail ? [item.thumbnail] : [],
                },
                unit_amount: Math.round((item.price || 0) * 100),
            },
            quantity: item.quantity || 1,
        }))

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items,
            mode: 'payment',
            success_url: `${req.headers.origin}/success`,
            cancel_url: `${req.headers.origin}/cart`,
        })

        res.status(200).json({ url: session.url })
    } catch (err) {
        console.error('ERROR EN EL BACKEND:', err.message)
        res.status(500).json({ error: err.message })
    }
}
