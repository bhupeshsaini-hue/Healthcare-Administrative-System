const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('firebase-admin');
const path = require('path');

dotenv.config();

// Initialize Firebase Admin
if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  } catch (err) {
    console.warn("Service account initialization failed:", err.message);
  }
} else {
  try {
    admin.initializeApp({ projectId: 'medicare-c9f0c' });
  } catch(e) {
    console.warn("Firebase admin initialization failed:", e.message);
  }
}

const stripe = process.env.STRIPE_SECRET_KEY ? require('stripe')(process.env.STRIPE_SECRET_KEY) : null;

const app = express();

// Middleware
app.use(cors());

// Webhook endpoint needs raw body
app.post('/api/webhook', express.raw({type: 'application/json'}), async (request, response) => {
  const sig = request.headers['stripe-signature'];
  let event;
  try {
    if (stripe && process.env.STRIPE_WEBHOOK_SECRET) {
      event = stripe.webhooks.constructEvent(request.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    }
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return response.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event && event.type === 'checkout.session.completed') {
    const session = event.data.object;
    console.log('Payment checkout completed:', session.id);
  }
  response.send();
});

// For all other routes, use JSON parser
app.use(express.json());

// Serve uploads folder as static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const uploadRoutes = require('./routes/upload');
app.use('/api/upload', uploadRoutes);

if (stripe) {
  app.post('/api/payment/create-checkout-session', async (req, res) => {
    try {
      const { appointmentDetails, successUrl, cancelUrl } = req.body;
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'inr',
              product_data: {
                name: `Appointment with ${appointmentDetails.doctorName || 'Doctor'}`,
                description: `Service: ${appointmentDetails.serviceName || 'General'} | Date: ${appointmentDetails.date} | Time: ${appointmentDetails.time}`,
              },
              unit_amount: (appointmentDetails.amount || 500) * 100,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          doctorId: appointmentDetails.doctorId || '',
          patientName: appointmentDetails.patientName || '',
          date: appointmentDetails.date || '',
          time: appointmentDetails.time || '',
          appointmentId: appointmentDetails.appointmentId || ''
        }
      });
      res.json({ id: session.id, url: session.url });
    } catch (error) {
      console.error('Error creating checkout session:', error);
      res.status(500).json({ error: error.message });
    }
  });
}

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    server: 'ok',
    database: 'firebase-firestore'
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`[MediCare Backend] Running on port ${PORT}`);
  console.log(`[MediCare Backend] Database powered by Firebase Firestore`);
});

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error(`\n[Error] Port ${PORT} is already in use.\n`);
  } else {
    console.error('[Error] Server error:', e);
  }
});
