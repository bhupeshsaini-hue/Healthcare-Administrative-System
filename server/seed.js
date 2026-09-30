const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
const Service = require('./models/Service');
const dotenv = require('dotenv');

const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });

const defaultDoctors = [
  { id: 1, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80', name: 'Dr. Sarah Johnson', spec: 'Cardiology', desc: 'Expert in adult cardiology and echocardiography with over 15 years of experience.', experience: '15+ Years', patientsTreated: '10,000+', education: 'MD - Harvard Medical School, Residency - Johns Hopkins Hospital', achievements: 'American Heart Association Award (2021)' },
  { id: 2, image: 'https://images.unsplash.com/photo-1594824436998-d8f32f4c9c1b?w=500&q=80', name: 'Dr. Michael Chen', spec: 'Neurology', desc: 'Specializing in neurodegenerative disorders and stroke management.', experience: '12 Years', patientsTreated: '8,500+', education: 'MD - Stanford University, Fellowship - Mayo Clinic', achievements: 'Excellence in Neurology Research (2020)' },
  { id: 3, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&q=80', name: 'Dr. Emily Williams', spec: 'Pediatrics', desc: 'Dedicated to providing comprehensive healthcare for children from birth to adolescence.', experience: '10 Years', patientsTreated: '15,000+', education: 'MD - UCSF, Residency - Boston Children\'s Hospital', achievements: 'Best Pediatrician - Local Health Magazine (2022)' },
  { id: 4, image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&q=80', name: 'Dr. James Anderson', spec: 'Orthopedics', desc: 'Focuses on sports medicine and joint replacement surgeries.', experience: '18 Years', patientsTreated: '12,000+', education: 'MD - University of Pennsylvania, Fellowship - Hospital for Special Surgery', achievements: 'Top Orthopedic Surgeon (2019)' },
  { id: 5, image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80', name: 'Dr. Piyush Agarwal', spec: 'Dermatologist', desc: 'Specializing in medical and cosmetic dermatology with expertise in skin cancer and advanced treatments.', experience: '10+ Years', patientsTreated: '15,000+', education: 'MBBS - AIIMS, MD Dermatology - Safdarjung Hospital', achievements: 'Awarded Best Dermatologist by Indian Medical Association (2022)' }
];

const defaultServices = [
  { id: 'general-checkup', image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80', title: 'General Checkup', desc: 'Routine medical examinations to ensure your overall health. Our general checkups include blood tests, vital sign monitoring, and personalized health advice tailored to your lifestyle.' },
  { id: 'cardiology', image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=500&q=80', title: 'Cardiology', desc: 'State-of-the-art diagnostic and treatment facilities for all heart-related conditions. Our experienced cardiologists provide comprehensive care from prevention to advanced surgical interventions.' },
  { id: 'pediatrics', image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=500&q=80', title: 'Pediatrics', desc: 'Compassionate care for infants, children, and adolescents. We handle everything from vaccinations and routine checkups to specialized treatments in a child-friendly environment.' },
  { id: 'laboratory-tests', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=500&q=80', title: 'Laboratory Tests', desc: 'Our fully equipped modern laboratory provides accurate and rapid results for a wide range of diagnostic tests, ensuring timely and effective medical treatment.' },
  { id: 'blood-pressure-check', image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=500&q=80', title: 'Blood Pressure Check', desc: 'Regular monitoring of your blood pressure to prevent cardiovascular diseases. We provide immediate readings and expert consultation on maintaining healthy levels.' },
  { id: 'blood-sugar-test', image: 'https://images.unsplash.com/photo-1581594549595-35f6edc7b762?w=500&q=80', title: 'Blood Sugar Test', desc: 'Accurate and rapid blood glucose testing to monitor diabetes and metabolic health. Get instant results and personalized dietary or medical advice.' },
  { id: 'full-blood-count', image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&q=80', title: 'Full Blood Count', desc: 'Comprehensive CBC tests to evaluate your overall health and detect a wide range of disorders, including anemia, infection, and leukemia.' },
  { id: 'x-ray-scan', image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=500&q=80', title: 'X-Ray Scan', desc: 'Advanced radiological imaging services for accurate diagnosis of bone fractures, joint issues, and internal conditions in a safe environment.' },
];

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare');
    console.log('Connected to MongoDB for seeding...');

    for (const doc of defaultDoctors) {
      const exists = await Doctor.findOne({ name: doc.name });
      if (!exists) {
        await Doctor.create(doc);
        console.log(`Seeded Doctor: ${doc.name}`);
      } else {
        console.log(`Doctor already exists: ${doc.name}`);
      }
    }

    for (const svc of defaultServices) {
      const exists = await Service.findOne({ title: svc.title });
      if (!exists) {
        await Service.create(svc);
        console.log(`Seeded Service: ${svc.title}`);
      } else {
        console.log(`Service already exists: ${svc.title}`);
      }
    }

    console.log('Seeding complete.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
}

seedData();
