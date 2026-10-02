const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');
require('dotenv').config({ path: '../.env' });
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const indianNames = [
  "Dr. Arjun Mehta", "Dr. Ananya Sharma", "Dr. Riya Kapoor", "Dr. Rahul Verma",
  "Dr. Sneha Desai", "Dr. Rohan Nair", "Dr. Pooja Joshi", "Dr. Amit Patel", 
  "Dr. Nisha Gupta", "Dr. Sunil Kumar", "Dr. Kavita Singh", "Dr. Sanjay Dutt",
  "Dr. Priya Reddy", "Dr. Suresh Raina", "Dr. Aishwarya Rai", "Dr. Ramesh Babu",
  "Dr. Meera Chopra", "Dr. Karthik Aryan"
];

// Reliable Unsplash URLs for doctors
const photos = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&q=80",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&q=80",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&q=80",
  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80",
  "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=500&q=80",
  "https://images.unsplash.com/photo-1527613426496-2287d6dba646?w=500&q=80",
  "https://images.unsplash.com/photo-1550831107-1553da8c8464?w=500&q=80",
  "https://images.unsplash.com/photo-1594824436998-d40ee197e44c?w=500&q=80",
  "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=500&q=80",
  "https://images.unsplash.com/photo-1582750433449-648ed127d09e?w=500&q=80"
];

async function fixDoctors() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare');
    console.log('Connected to MongoDB');

    let nameIdx = 0;
    let photoIdx = 0;

    const getNextName = () => indianNames[nameIdx++ % indianNames.length];
    const getNextPhoto = () => photos[photoIdx++ % photos.length];

    // 1. Update existing old doctors
    const allDoctors = await Doctor.find();
    console.log(`Found ${allDoctors.length} existing doctors.`);

    for (const doc of allDoctors) {
      if (doc.name.includes("Sarah Johnson") || doc.name.includes("Michael Chen") || 
          doc.name.includes("Emily Williams") || doc.name.includes("James Anderson") ||
          (!doc.name.includes("Piyush Agarwal") && !doc.name.startsWith("Dr. "))) {
        
        console.log(`Updating old doctor: ${doc.name}`);
        doc.name = getNextName();
        doc.image = getNextPhoto();
        doc.education = 'MBBS - AIIMS New Delhi, MD - Specialization';
        doc.achievements = 'National Medical Excellence Award';
        await doc.save();
      } else if (doc.name.includes("Piyush Agarwal")) {
        console.log(`Found Piyush Agarwal. Verifying image...`);
        // The current Unsplash URL for Piyush is valid, but let's ensure it's high quality
        doc.image = "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80";
        await doc.save();
      } else {
        // Other doctors - ensure their image works (if they have the broken Michael Chen one)
        if (doc.image && doc.image.includes("1594824436998-d8f32f4c9c1b")) {
            doc.image = getNextPhoto();
            await doc.save();
        }
      }
    }

    // 2. Ensure every service has at least 2 doctors
    const allServices = await Service.find();
    console.log(`Found ${allServices.length} services.`);

    for (const svc of allServices) {
      // Find how many doctors have this service as their spec
      const matchingDoctors = await Doctor.find({ spec: svc.title });
      console.log(`Service ${svc.title} has ${matchingDoctors.length} doctors.`);
      
      let needed = 2 - matchingDoctors.length;
      while (needed > 0) {
        const newDoctor = new Doctor({
          name: getNextName(),
          spec: svc.title,
          experience: `${Math.floor(Math.random() * 10) + 5}+ Years`,
          education: 'MBBS - AIIMS New Delhi, MD - Specialization',
          desc: `Expert in ${svc.title} with years of dedicated practice.`,
          achievements: 'Outstanding Care Award',
          image: getNextPhoto(),
          patientsTreated: `${Math.floor(Math.random() * 10) + 5},000+`
        });
        await newDoctor.save();
        console.log(`Added new doctor for ${svc.title}: ${newDoctor.name}`);
        needed--;
      }
    }

    console.log('Database fixed successfully.');
    process.exit(0);

  } catch (error) {
    console.error('Error fixing database:', error);
    process.exit(1);
  }
}

fixDoctors();
