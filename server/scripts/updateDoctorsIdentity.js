const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
require('dotenv').config({ path: '../.env' });

const indianNames = [
  "Dr. Arjun Mehta", "Dr. Ananya Sharma", "Dr. Riya Kapoor", "Dr. Rahul Verma",
  "Dr. Rajesh Iyer", "Dr. Kavya Menon", "Dr. Aditya Singhania", "Dr. Sneha Desai",
  "Dr. Vikram Malhotra", "Dr. Neha Pillai", "Dr. Rohan Nair", "Dr. Pooja Joshi"
];

// High quality professional photos from Unsplash for Indian-looking doctors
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

const nonIndianNamesList = [
  "James Anderson", "Emily Williams", "Sarah Johnson", "Michael Chen",
  "John", "David", "Robert", "Mary", "Patricia", "Jennifer", "Linda",
  "Elizabeth", "William", "Richard", "Joseph", "Thomas", "Charles", "Christopher",
  "Daniel", "Matthew", "Anthony", "Mark", "Donald", "Steven", "Paul", "Andrew",
  "Joshua", "Kenneth", "Kevin", "Brian", "George", "Edward", "Ronald", "Timothy",
  "Jason", "Jeffrey", "Ryan", "Jacob", "Gary", "Nicholas", "Eric", "Jonathan",
  "Stephen", "Larry", "Justin", "Scott", "Brandon", "Benjamin", "Samuel", "Gregory",
  "Frank", "Alexander", "Raymond", "Patrick", "Jack", "Dennis", "Jerry", "Tyler",
  "Aaron", "Jose", "Adam", "Henry", "Nathan", "Douglas", "Zachary", "Peter",
  "Kyle", "Walter", "Ethan", "Jeremy", "Harold", "Keith", "Christian", "Roger",
  "Noah", "Gerald", "Carl", "Terry", "Sean", "Austin", "Arthur", "Lawrence",
  "Jesse", "Dylan", "Bryan", "Joe", "Jordan", "Billy", "Bruce", "Albert",
  "Willie", "Gabriel", "Logan", "Alan", "Juan", "Wayne", "Roy", "Ralph",
  "Randy", "Eugene", "Vincent", "Russell", "Elijah", "Louis", "Bobby", "Philip",
  "Johnny"
];

const isNonIndianName = (name) => {
  const lowerName = name.toLowerCase();
  return nonIndianNamesList.some(nonIndian => lowerName.includes(nonIndian.toLowerCase()));
};

async function runUpdate() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare');
    console.log('Connected to MongoDB');

    const doctors = await Doctor.find();
    let nameIndex = 0;
    let updatedCount = 0;

    for (const doc of doctors) {
      if (isNonIndianName(doc.name) || !doc.name.startsWith('Dr. ')) {
        const oldName = doc.name;
        doc.name = indianNames[nameIndex % indianNames.length];
        doc.image = professionalPhotos[nameIndex % professionalPhotos.length];

        // Remove non-Indian university names in education
        if (doc.education && (doc.education.includes('Harvard') || doc.education.includes('Pennsylvania') || doc.education.includes('Johns Hopkins') || doc.education.includes('Stanford'))) {
          doc.education = 'MBBS - AIIMS New Delhi, MD - Specialization';
        }

        if (doc.achievements && doc.achievements.includes('American')) {
          doc.achievements = 'National Medical Excellence Award';
        }

        await doc.save();
        console.log(`Updated old doctor: ${oldName} -> ${doc.name}`);
        nameIndex++;
        updatedCount++;
      }
    }

    console.log(`Total doctors updated: ${updatedCount}`);
    console.log('Update completed successfully.');
    process.exit(0);
  } catch (err) {
    console.error('Update failed:', err);
    process.exit(1);
  }
}

runUpdate();
