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

// We will connect to MongoDB later in the connectDB function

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

// Serve uploads folder as static files
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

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
const uploadRoutes = require('./routes/upload');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/login-history', loginHistoryRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/upload', uploadRoutes);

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

app.get('/api/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  res.json({
    success: true,
    server: 'ok',
    database: states[dbState] || 'unknown',
  });
});

const PORT = process.env.PORT || 5000;

const connectDB = async () => {
  try {
    console.log('[Backend]');
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare', {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });
    console.log('MongoDB connected successfully');
    
    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log('API ready');
    });

    server.on('error', (e) => {
      if (e.code === 'EADDRINUSE') {
        console.error(`\n[Error] Port ${PORT} is already in use. Please stop any running backend instances or processes using this port.\n`);
        process.exit(1);
      } else {
        console.error('[Error] Server error:', e);
      }
    });
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

connectDB();
