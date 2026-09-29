const defaultDoctors = [
  { id: 1, name: 'Dr. Anjali Sharma', spec: 'Cardiology', desc: 'Expert in cardiovascular health and advanced heart surgery.', image: '/assets/doctors/doc1.jpg', experience: '15+ Years', patientsTreated: '10,000+', education: 'MBBS, MD (Cardiology) - AIIMS Delhi', achievements: 'Awarded Best Cardiologist 2023, Performed 500+ successful bypass surgeries.' },
  { id: 2, name: 'Dr. Rajesh Kumar', spec: 'Neurology', desc: 'Specializing in neurological disorders and brain health.', image: '/assets/doctors/doc2.jpg', experience: '12+ Years', patientsTreated: '8,500+', education: 'MBBS, DM (Neurology) - JIPMER', achievements: 'Lead researcher in Alzheimer’s treatment protocol, Member of Indian Academy of Neurology.' },
  { id: 3, name: 'Dr. Priya Desai', spec: 'Pediatrics', desc: 'Dedicated to the physical and mental health of children.', image: '/assets/doctors/doc3.jpg', experience: '10+ Years', patientsTreated: '15,000+', education: 'MBBS, MD (Pediatrics) - CMC Vellore', achievements: 'Pioneered child-friendly vaccination programs, Received Excellence in Pediatric Care Award.' },
  { id: 4, name: 'Dr. Vikram Singh', spec: 'Orthopedics', desc: 'Focuses on injuries and diseases of the musculoskeletal system.', image: '/assets/doctors/doc4.jpg', experience: '18+ Years', patientsTreated: '12,000+', education: 'MBBS, MS (Orthopedics) - KGMU', achievements: 'Expert in robotic joint replacement surgery, Over 1,000 successful knee replacements.' },
  { id: 5, name: 'Dr. Piyush Agarwal', spec: 'General Surgery', desc: 'Expert in minimally invasive and advanced robotic surgeries.', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80', experience: '20+ Years', patientsTreated: '50,000+', education: 'MBBS, MS - MAMC Delhi, FRCS (London). Advanced Fellowship in Minimally Invasive and Robotic Surgery (USA).', achievements: 'Pioneer in Laparoscopic Surgery in India. Honored with the National Healthcare Excellence Award 2022. Successfully completed over 5,000 complex robotic procedures.' }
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

// Initialize LocalStorage if empty
if (!localStorage.getItem('medicare_doctors')) {
  localStorage.setItem('medicare_doctors', JSON.stringify(defaultDoctors));
} else {
  // Patch to ensure Dr. Piyush Agarwal is in the local storage and updated
  let current = JSON.parse(localStorage.getItem('medicare_doctors'));
  let piyushIndex = current.findIndex(d => d.name.toLowerCase().includes('piyush'));
  if (piyushIndex !== -1) {
    const existingImage = current[piyushIndex].image;
    current[piyushIndex] = { ...defaultDoctors[4], image: existingImage, id: current[piyushIndex].id };
  } else {
    current.push(defaultDoctors[4]);
  }
  localStorage.setItem('medicare_doctors', JSON.stringify(current));
}
if (!localStorage.getItem('medicare_services')) {
  localStorage.setItem('medicare_services', JSON.stringify(defaultServices));
}

// Database Helper Functions
export const getDoctors = () => {
  return JSON.parse(localStorage.getItem('medicare_doctors')) || [];
};

export const addDoctor = (doctorObj) => {
  const currentDoctors = getDoctors();
  const newDoctor = {
    ...doctorObj,
    id: Date.now(), // Generate a unique ID
    image: doctorObj.image || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&q=80', // Default professional image
    patientsTreated: doctorObj.patientsTreated || '0',
    education: doctorObj.education || 'N/A',
    achievements: doctorObj.achievements || 'Newly Joined'
  };
  currentDoctors.push(newDoctor);
  localStorage.setItem('medicare_doctors', JSON.stringify(currentDoctors));
};

export const deleteDoctor = (id) => {
  const currentDoctors = getDoctors();
  const filtered = currentDoctors.filter(doc => doc.id !== id);
  localStorage.setItem('medicare_doctors', JSON.stringify(filtered));
};

export const updateDoctor = (id, updatedData) => {
  const currentDoctors = getDoctors();
  const index = currentDoctors.findIndex(doc => doc.id === parseInt(id));
  if (index !== -1) {
    currentDoctors[index] = { ...currentDoctors[index], ...updatedData };
    localStorage.setItem('medicare_doctors', JSON.stringify(currentDoctors));
  }
};

export const getServices = () => {
  return JSON.parse(localStorage.getItem('medicare_services')) || [];
};

export const addService = (serviceObj) => {
  const currentServices = getServices();
  const newService = {
    ...serviceObj,
    id: serviceObj.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
    image: serviceObj.image || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80',
  };
  currentServices.push(newService);
  localStorage.setItem('medicare_services', JSON.stringify(currentServices));
};

export const deleteService = (id) => {
  const currentServices = getServices();
  const filtered = currentServices.filter(svc => svc.id !== id);
  localStorage.setItem('medicare_services', JSON.stringify(filtered));
};

export const updateService = (id, updatedData) => {
  const currentServices = getServices();
  const index = currentServices.findIndex(svc => svc.id === id);
  if (index !== -1) {
    currentServices[index] = { ...currentServices[index], ...updatedData };
    localStorage.setItem('medicare_services', JSON.stringify(currentServices));
  }
};

// --- Appointments Generation & Helpers ---
const generateMockAppointments = () => {
  const patientNames = ['Rahul Sharma', 'Priya Patel', 'Amit Kumar', 'Neha Gupta', 'Vikram Singh', 'Anjali Desai', 'Rajesh Verma', 'Sneha Iyer', 'Karan Malhotra', 'Pooja Reddy', 'Suresh Nair', 'Divya Menon', 'Gaurav Joshi', 'Kavita Rao', 'Siddharth Bose', 'Ritu Kapoor', 'Manish Tiwari', 'Swati Mehta', 'Deepak Chauhan', 'Shruti Agarwal'];
  const statuses = ['Scheduled', 'Completed', 'Pending', 'Cancelled'];
  const docNames = defaultDoctors.map(d => d.name);
  const srvNames = defaultServices.map(s => s.title);

  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const getRandomTime = () => `${Math.floor(Math.random() * 8 + 9)}:${Math.random() > 0.5 ? '00' : '30'} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
  const getRandomDate = () => `2026-09-${Math.floor(Math.random() * 28 + 1).toString().padStart(2, '0')}`;

  const docApps = [];
  const srvApps = [];

  for (let i = 1; i <= 34; i++) {
    docApps.push({
      id: `doc-app-${i}`,
      patientName: getRandom(patientNames),
      assignedTo: getRandom(docNames),
      date: getRandomDate(),
      time: getRandomTime(),
      status: getRandom(statuses)
    });

    srvApps.push({
      id: `srv-app-${i}`,
      patientName: getRandom(patientNames),
      assignedTo: getRandom(srvNames),
      date: getRandomDate(),
      time: getRandomTime(),
      status: getRandom(statuses)
    });
  }
  
  return { docApps, srvApps };
};

if (!localStorage.getItem('medicare_doc_appointments') || !localStorage.getItem('medicare_srv_appointments')) {
  const { docApps, srvApps } = generateMockAppointments();
  localStorage.setItem('medicare_doc_appointments', JSON.stringify(docApps));
  localStorage.setItem('medicare_srv_appointments', JSON.stringify(srvApps));
}

export const getDoctorAppointments = () => {
  return JSON.parse(localStorage.getItem('medicare_doc_appointments')) || [];
};

export const getServiceAppointments = () => {
  return JSON.parse(localStorage.getItem('medicare_srv_appointments')) || [];
};
