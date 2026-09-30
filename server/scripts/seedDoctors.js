const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');
require('dotenv').config({ path: '../.env' });

const indianNames = [
  "Dr. Aarav Sharma", "Dr. Ananya Mehta", "Dr. Rohan Malhotra", "Dr. Kavya Iyer", 
  "Dr. Aditya Verma", "Dr. Priya Nair", "Dr. Rahul Kapoor", "Dr. Sneha Joshi",
  "Dr. Vikram Singh", "Dr. Neha Gupta", "Dr. Siddharth Patel", "Dr. Meera Reddy",
  "Dr. Arjun Desai", "Dr. Riya Choudhary", "Dr. Kunal Bhatia", "Dr. Pooja Agarwal"
];

// High quality professional photos from Unsplash
const professionalPhotos = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400",
  "https://images.unsplash.com/photo-1594824436998-d40ee197e44c?auto=format&fit=crop&q=80&w=400&h=400",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400",
  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400&h=400",
  "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=400&h=400",
  "https://images.unsplash.com/photo-1527613426496-2287d6dba646?auto=format&fit=crop&q=80&w=400&h=400",
  "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&q=80&w=400&h=400"
];

const quotes = [
  "Specialist in adult cardiology and preventive heart care with extensive clinical experience.",
  "Committed to providing compassionate and comprehensive medical care.",
  "Expert in advanced surgical procedures and minimally invasive techniques.",
  "Dedicated to pediatric wellness and early childhood development.",
  "Focused on holistic healing and long-term patient wellbeing."
];

async function runSeed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare');
    console.log('Connected to MongoDB');

    const services = await Service.find();
    if (services.length === 0) {
      console.log('No services found. Add some services first.');
      process.exit(0);
    }

    let nameIndex = 0;
    
    for (const service of services) {
      const specName = service.title;
      const doctorsForService = await Doctor.find({ spec: specName });
      
      let existingCount = doctorsForService.length;
      
      // Update existing doctors to ensure they have Indian names and new fields
      for (let i = 0; i < existingCount; i++) {
        const doc = doctorsForService[i];
        let needsUpdate = false;
        
        if (!doc.name || !doc.name.startsWith("Dr.") || doc.name.includes("Doctor")) {
          doc.name = indianNames[nameIndex % indianNames.length];
          nameIndex++;
          needsUpdate = true;
        }
        if (!doc.image || !doc.image.startsWith("http") || doc.image.includes("random")) {
          doc.image = professionalPhotos[nameIndex % professionalPhotos.length];
          needsUpdate = true;
        }
        if (!doc.experience) { doc.experience = "15+ Years"; needsUpdate = true; }
        if (!doc.patientsTreated) { doc.patientsTreated = "10,000+"; needsUpdate = true; }
        if (!doc.education) { doc.education = "MBBS, MD, Fellowship"; needsUpdate = true; }
        if (!doc.achievements) { doc.achievements = "National Excellence Award, Multiple Publications"; needsUpdate = true; }
        if (!doc.desc) { doc.desc = quotes[nameIndex % quotes.length]; needsUpdate = true; }

        if (needsUpdate) {
          await doc.save();
          console.log(`Updated existing doctor: ${doc.name}`);
        }
      }

      // Add missing doctors to reach at least 2
      while (existingCount < 2) {
        const newDocName = indianNames[nameIndex % indianNames.length];
        const newDocPhoto = professionalPhotos[nameIndex % professionalPhotos.length];
        
        const newDoctor = new Doctor({
          name: newDocName,
          spec: specName,
          image: newDocPhoto,
          experience: "12+ Years",
          patientsTreated: "8,000+",
          education: "MBBS, MS/MD, Specialized Fellowship",
          achievements: "Gold Medalist, Research Contributor",
          desc: quotes[nameIndex % quotes.length]
        });
        
        await newDoctor.save();
        console.log(`Created new doctor: ${newDocName} for ${specName}`);
        
        nameIndex++;
        existingCount++;
      }
    }

    console.log('Migration completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

runSeed();
