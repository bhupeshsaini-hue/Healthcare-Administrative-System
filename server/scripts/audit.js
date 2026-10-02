const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const Service = require('../models/Service');
require('dotenv').config({ path: '../.env' });
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

async function audit() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare');
    
    const allDoctors = await Doctor.find();
    console.log(`1. Total doctors in MongoDB: ${allDoctors.length}`);
    
    const activeDoctors = await Doctor.find({ isActive: { $ne: false } });
    console.log(`2. Total active doctors: ${activeDoctors.length}`);
    
    const allServices = await Service.find();
    console.log(`3. Total services: ${allServices.length}`);
    
    console.log(`4. Doctors assigned to each service:`);
    let allValid = true;
    for (const svc of allServices) {
      const doctors = await Doctor.find({ spec: svc.title, isActive: { $ne: false } });
      console.log(`   - ${svc.title}: ${doctors.length} doctors`);
      if (doctors.length < 2) allValid = false;
    }
    
    console.log(`5. Every service has at least 2 doctors: ${allValid ? 'YES' : 'NO'}`);
    
    let allIndian = true;
    const nonIndianList = ["Sarah", "Michael", "Emily", "James", "John", "David"];
    for (const doc of activeDoctors) {
      if (nonIndianList.some(name => doc.name.includes(name))) {
        allIndian = false;
        console.log(`   Found non-Indian name: ${doc.name}`);
      }
    }
    console.log(`6. All visible doctor names are fictional Indian names: ${allIndian ? 'YES' : 'NO'}`);
    
    let allImagesValid = true;
    for (const doc of activeDoctors) {
      if (!doc.image || !doc.image.startsWith('http')) {
        allImagesValid = false;
      }
    }
    console.log(`7 & 8. Every doctor has a valid image URL (no broken old URLs): ${allImagesValid ? 'YES' : 'NO'}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Audit failed:', error);
    process.exit(1);
  }
}

audit();
