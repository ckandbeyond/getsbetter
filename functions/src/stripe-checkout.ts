import * as functions from "firebase-functions";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2025-02-24.acacia",
});

export const createCheckoutSession = functions.https.onRequest(
  async (req, res) => {
    // CORS headers
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.set("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
      res.status(204).send("");
      return;
    }

    if (req.method !== "POST") {
      res.status(405).json({error: "Method not allowed"});
      return;
    }

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "eur",
              product_data: {
                name: "It Gets Better — Children's Picture Book",
                description:
                  "Hardcover, 36 pages. By Agnya Kamath. ISBN: 978-3-00-071579-3",
                images: ["https://getsbetter.org/og-image.png"],
              },
              unit_amount: 2499, // €24.99 in cents
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        shipping_address_collection: {
          allowed_countries: [
            "DE", "AT", "CH", "FR", "NL", "BE", "IT", "ES", "PT",
            "GB", "IE", "DK", "SE", "NO", "FI", "PL", "CZ",
            "US", "CA", "AU",
          ],
        },
        success_url: `${req.headers.origin}/?success=true`,
        cancel_url: `${req.headers.origin}/?canceled=true`,
      });

      res.json({url: session.url});
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown error";
      console.error("Stripe checkout error:", message);
      res.status(500).json({error: message});
    }
  }
);
