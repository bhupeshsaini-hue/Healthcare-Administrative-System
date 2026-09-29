const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('firebase-admin');

dotenv.config();

// Initialize Firebase Admin (Using application default credentials or env variables)
// Important: Provide the FIREBASE_SERVICE_ACCOUNT_KEY in your env variables or pass it here
if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} else {
  // Try to initialize using default env var GOOGLE_APPLICATION_CREDENTIALS if set
  try {
    admin.initializeApp();
  } catch(e) {
    console.warn("Firebase admin initialization failed. Firestore updates in webhook will not work unless configured.");
  }
}

const db = admin.apps.length > 0 ? admin.firestore() : null;

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();

// Middleware
app.use(cors());

// Webhook endpoint needs raw body
app.post('/api/webhook', express.raw({type: 'application/json'}), async (request, response) => {
  const sig = request.headers['stripe-signature'];

  let event;

  try {
    event = stripe.webhooks.constructEvent(request.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    
    // Update the appointment in Firestore
    if (db && session.metadata && session.metadata.appointmentId) {
      try {
        await db.collection('appointments').doc(session.metadata.appointmentId).update({
          paymentStatus: 'paid',
          paymentId: session.payment_intent,
        });
        console.log(`Payment was successful and appointment ${session.metadata.appointmentId} updated.`);
      } catch (err) {
        console.error('Error updating appointment in Firestore:', err);
      }
    } else {
      console.log(`Payment was successful for session: ${session.id}, but no appointmentId in metadata or db not initialized.`);
    }
  }

  // Return a 200 response to acknowledge receipt of the event
  response.send();
});

// For all other routes, use JSON parser
app.use(express.json());

app.post('/api/payment/create-checkout-session', async (req, res) => {
  try {
    const { appointmentDetails, successUrl, cancelUrl } = req.body;

    // Create a Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: `Appointment with ${appointmentDetails.doctorName}`,
              description: `Service: ${appointmentDetails.serviceName} | Date: ${appointmentDetails.date} | Time: ${appointmentDetails.time}`,
            },
            unit_amount: appointmentDetails.amount * 100, // Stripe expects amounts in cents/paise
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        doctorId: appointmentDetails.doctorId,
        patientName: appointmentDetails.patientName,
        date: appointmentDetails.date,
        time: appointmentDetails.time,
      }
    });

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
