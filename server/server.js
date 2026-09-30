const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('firebase-admin');
const mongoose = require('mongoose');
const dns = require('dns');

// Force Google DNS to bypass strict local ISP blocks on SRV queries
dns.setServers(['8.8.8.8', '8.8.4.4']);

dotenv.config();

// Initialize Firebase Admin
if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
} else {
  try {
    // Only projectId is needed to verify ID tokens, which avoids the need for a secure Service Account Key
    admin.initializeApp({ projectId: 'medicare-c9f0c' });
  } catch(e) {
    console.warn("Firebase admin initialization failed:", e.message);
  }
}

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();

// Middleware
app.use(cors());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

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

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    // We will update the appointment in MongoDB instead of Firestore
    const Appointment = require('./models/Appointment');
    if (session.metadata && session.metadata.appointmentId) {
      try {
        await Appointment.findByIdAndUpdate(session.metadata.appointmentId, {
          paymentStatus: 'paid',
          paymentId: session.payment_intent,
        });
        console.log(`Payment was successful and appointment ${session.metadata.appointmentId} updated.`);
      } catch (err) {
        console.error('Error updating appointment in MongoDB:', err);
      }
    }
  }
  response.send();
});

// For all other routes, use JSON parser
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const doctorRoutes = require('./routes/doctors');
const serviceRoutes = require('./routes/services');
const appointmentRoutes = require('./routes/appointments');
const loginHistoryRoutes = require('./routes/loginHistory');
const paymentRoutes = require('./routes/payments');
const reportRoutes = require('./routes/reports');
const adminRoutes = require('./routes/admin');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/login-history', loginHistoryRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/admin', adminRoutes);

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
              name: `Appointment with ${appointmentDetails.doctorName}`,
              description: `Service: ${appointmentDetails.serviceName} | Date: ${appointmentDetails.date} | Time: ${appointmentDetails.time}`,
            },
            unit_amount: appointmentDetails.amount * 100,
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
        appointmentId: appointmentDetails.appointmentId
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
