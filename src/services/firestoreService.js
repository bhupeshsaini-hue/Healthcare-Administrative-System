import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  setDoc,
  orderBy 
} from 'firebase/firestore';
import { db } from '../firebase';

// High-quality default doctors used only for first-time seeding when Firestore is empty
export const DEFAULT_DOCTORS = [
  {
    name: 'Dr. Arjun Mehta',
    spec: 'Cardiology',
    desc: 'Expert in adult cardiology, echocardiography, coronary interventions, and preventive heart care.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600',
    experience: '15+ Years',
    patientsTreated: '10,000+',
    education: 'MBBS - AIIMS New Delhi, MD (Cardiology)',
    achievements: 'National Medical Excellence Award (2021), 500+ successful bypass surgeries',
    isActive: true
  },
  {
    name: 'Dr. Ananya Sharma',
    spec: 'Neurology',
    desc: 'Specializing in neurodegenerative disorders, stroke management, and advanced neuro-critical care.',
    image: 'https://images.unsplash.com/photo-1594824436998-d40ee197e44c?auto=format&fit=crop&q=80&w=600',
    experience: '12+ Years',
    patientsTreated: '8,500+',
    education: 'MBBS - CMC Vellore, DM (Neurology)',
    achievements: 'Lead Researcher in Alzheimer’s treatment protocol, Indian Academy of Neurology',
    isActive: true
  },
  {
    name: 'Dr. Priya Nair',
    spec: 'Pediatrics',
    desc: 'Dedicated to providing compassionate and comprehensive pediatric care, newborn wellness, and adolescent health.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600',
    experience: '10+ Years',
    patientsTreated: '15,000+',
    education: 'MBBS - JIPMER, MD (Pediatrics)',
    achievements: 'Pioneered child-friendly vaccination programs, Excellence in Pediatric Care Award',
    isActive: true
  },
  {
    name: 'Dr. Rahul Kapoor',
    spec: 'Orthopedics',
    desc: 'Specialist in robotic joint replacement surgery, sports injury rehabilitation, and complex trauma.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    experience: '18+ Years',
    patientsTreated: '12,000+',
    education: 'MBBS - KEM Hospital, MS (Orthopedics)',
    achievements: 'Top Orthopedic Surgeon Award, 1,000+ successful robotic knee replacements',
    isActive: true
  },
  {
    name: 'Dr. Piyush Agarwal',
    spec: 'General Surgery',
    desc: 'Pioneer in minimally invasive laparoscopic surgery, advanced robotic GI procedures, and surgical care.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600',
    experience: '20+ Years',
    patientsTreated: '50,000+',
    education: 'MBBS, MS - MAMC Delhi, FRCS (London)',
    achievements: 'Pioneer in Laparoscopic Surgery in India, National Healthcare Excellence Award 2022',
    isActive: true
  },
  {
    name: 'Dr. Kavya Iyer',
    spec: 'Dermatology',
    desc: 'Expert in clinical dermatology, aesthetic skincare, laser treatments, and skin health rejuvenation.',
    image: 'https://images.unsplash.com/photo-1527613426496-2287d6dba646?auto=format&fit=crop&q=80&w=600',
    experience: '11+ Years',
    patientsTreated: '14,000+',
    education: 'MBBS - Safdarjung Hospital, MD (Dermatology)',
    achievements: 'Best Dermatologist by Indian Medical Association 2022',
    isActive: true
  },
  {
    name: 'Dr. Siddharth Patel',
    spec: 'Ophthalmology',
    desc: 'Specialist in advanced cataract surgery, LASIK, corneal transplants, and diabetic retinopathy.',
    image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=600',
    experience: '14+ Years',
    patientsTreated: '18,000+',
    education: 'MBBS, MS (Ophthalmology) - RP Centre AIIMS',
    achievements: 'International Society of Refractive Surgery Member, 4,000+ LASIK surgeries',
    isActive: true
  },
  {
    name: 'Dr. Sneha Joshi',
    spec: 'Gynecology',
    desc: 'Specialized in maternal care, high-risk obstetrics, and laparoscopic gynecological wellness.',
    image: 'https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&q=80&w=600',
    experience: '13+ Years',
    patientsTreated: '11,000+',
    education: 'MBBS, MS (Obstetrics & Gynecology) - PGIMER',
    achievements: 'Gold Medalist in Obstetrics, Champion of Women & Child Health Initiatives',
    isActive: true
  },
  {
    name: 'Dr. Rajesh Varma',
    spec: 'General Checkup',
    desc: 'Senior General Physician specializing in comprehensive preventive health checkups, routine diagnostics, and family medicine.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    experience: '16+ Years',
    patientsTreated: '25,000+',
    education: 'MBBS, MD (General Medicine) - Maulana Azad Medical College',
    achievements: 'Distinguished General Physician Award, Over 20,000 health checkups',
    isActive: true
  },
  {
    name: 'Dr. Vikram Malhotra',
    spec: 'X-Ray & Radiology',
    desc: 'Consultant Radiologist specializing in diagnostic digital X-rays, MRI, CT scans, ultrasound, and non-invasive imaging.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600',
    experience: '15+ Years',
    patientsTreated: '22,000+',
    education: 'MBBS - PGIMER, MD (Radiodiagnosis)',
    achievements: 'Excellence in Clinical Radiodiagnosis, 50,000+ successful scans analyzed',
    isActive: true
  },
  {
    name: 'Dr. Neha Gupta',
    spec: 'Laboratory Tests',
    desc: 'Senior Clinical Pathologist and Biochemist specializing in advanced hematology, molecular diagnostics, and routine health screenings.',
    image: 'https://images.unsplash.com/photo-1594824436998-d40ee197e44c?auto=format&fit=crop&q=80&w=600',
    experience: '13+ Years',
    patientsTreated: '35,000+',
    education: 'MBBS, MD (Pathology) - Lady Hardinge Medical College',
    achievements: 'Gold Medalist in Pathology, Quality Assurance Lead in Clinical Diagnostics',
    isActive: true
  },
  {
    name: 'Dr. Rohan Mehra',
    spec: 'ENT',
    desc: 'Senior ENT Surgeon and Otolaryngologist specializing in endoscopic sinus surgery, micro-ear surgery, vertigo, and throat disorders.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600',
    experience: '14+ Years',
    patientsTreated: '18,000+',
    education: 'MBBS, MS (ENT) - AIIMS New Delhi, DNB',
    achievements: 'Best Otolaryngologist Award 2022, Member Association of Otolaryngologists of India',
    isActive: true
  }
];

export const DEFAULT_SERVICES = [
  {
    title: 'General Checkup',
    desc: 'Routine medical examinations to ensure your overall health, vital signs monitoring, and personalized lifestyle advice.',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=80'
  },
  {
    title: 'Cardiology',
    desc: 'State-of-the-art diagnostic and treatment facilities for all heart-related conditions, ECG, and advanced cardiac care.',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=500&q=80'
  },
  {
    title: 'Pediatrics',
    desc: 'Compassionate healthcare for infants, children, and adolescents, including vaccinations and developmental screenings.',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=500&q=80'
  },
  {
    title: 'Neurology',
    desc: 'Comprehensive diagnostic and therapy services for brain, spine, and neurological disorders.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=500&q=80'
  },
  {
    title: 'Orthopedics',
    desc: 'Specialized care for bones, joints, ligaments, sports injuries, and advanced reconstructive surgeries.',
    image: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?w=500&q=80'
  },
  {
    title: 'Dermatology',
    desc: 'Advanced medical and cosmetic skin care, acne treatments, allergy management, and laser treatments.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&q=80'
  },
  {
    title: 'Laboratory Tests',
    desc: 'Fully equipped modern pathology laboratory providing fast, accurate diagnostic blood tests and screenings.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=500&q=80'
  },
  {
    title: 'X-Ray & Radiology',
    desc: 'High-precision digital radiological imaging and ultrasound scanning in a safe, comfortable environment.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=500&q=80'
  },
  {
    title: 'ENT',
    desc: 'Advanced ear, nose, and throat diagnostic, hearing assessment, and specialized surgical care.',
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=500&q=80'
  }
];

// Helper to normalize Firestore documents
const mapDoc = (docSnap) => {
  const data = docSnap.data();
  return {
    id: docSnap.id,
    _id: docSnap.id,
    ...data
  };
};

// ==========================================
// DOCTORS (Stored in Firestore 'doctors')
// ==========================================

export const getDoctors = async () => {
  let list = [];
  try {
    const colRef = collection(db, 'doctors');
    const snapshot = await getDocs(colRef);
    
    // If the database is empty, seed it once with the initial rich doctors
    if (snapshot.empty) {
      console.log('Firestore "doctors" collection is empty. Auto-seeding initial doctors...');
      await seedDoctorsToFirebase();
      const newSnapshot = await getDocs(colRef);
      list = newSnapshot.docs.map(mapDoc).filter(d => d.isActive !== false);
    } else {
      list = snapshot.docs.map(mapDoc).filter(d => d.isActive !== false);
    }
  } catch (error) {
    console.error('Error fetching doctors from Firestore:', error);
    // If Firestore rules blocked or connection failed, return default list for smooth UX
    list = DEFAULT_DOCTORS.map((d, i) => ({ id: `doc-${i + 1}`, _id: `doc-${i + 1}`, ...d }));
  }

  // Strictly deduplicate by doctor name so no duplicates ever show up in dropdowns or lists
  const seenNames = new Set();
  const uniqueDoctors = [];
  for (const doc of list) {
    const nameKey = (doc.name || '').trim().toLowerCase();
    if (!nameKey || seenNames.has(nameKey)) continue;
    seenNames.add(nameKey);
    uniqueDoctors.push(doc);
  }
  return uniqueDoctors;
};

export const getDoctorById = async (id) => {
  try {
    const docRef = doc(db, 'doctors', id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return mapDoc(snap);
    }
    // Fallback: check by matching id in list
    const all = await getDoctors();
    return all.find(d => d.id === id || d._id === id || d.name === id) || null;
  } catch (error) {
    console.error('Error fetching doctor by id:', error);
    const all = await getDoctors();
    return all.find(d => d.id === id || d._id === id) || null;
  }
};

export const addDoctor = async (doctorObj) => {
  try {
    const colRef = collection(db, 'doctors');
    const payload = {
      ...doctorObj,
      isActive: true,
      image: doctorObj.image || 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600',
      createdAt: new Date().toISOString()
    };
    const docRef = await addDoc(colRef, payload);
    return { id: docRef.id, _id: docRef.id, ...payload };
  } catch (error) {
    console.error('Error adding doctor to Firestore:', error);
    throw error;
  }
};

export const updateDoctor = async (id, updatedData) => {
  try {
    const docRef = doc(db, 'doctors', id);
    await updateDoc(docRef, {
      ...updatedData,
      updatedAt: new Date().toISOString()
    });
    return { id, _id: id, ...updatedData };
  } catch (error) {
    console.error('Error updating doctor in Firestore:', error);
    throw error;
  }
};

export const deleteDoctor = async (id) => {
  try {
    const docRef = doc(db, 'doctors', id);
    await deleteDoc(docRef);
    return { success: true, message: 'Doctor deleted from Firebase' };
  } catch (error) {
    console.error('Error deleting doctor from Firestore:', error);
    throw error;
  }
};

export const seedDoctorsToFirebase = async () => {
  try {
    const colRef = collection(db, 'doctors');
    const existingSnap = await getDocs(colRef);
    const existingNames = new Set(existingSnap.docs.map(d => (d.data().name || '').trim().toLowerCase()));

    for (const docData of DEFAULT_DOCTORS) {
      const nameKey = (docData.name || '').trim().toLowerCase();
      if (!existingNames.has(nameKey)) {
        await addDoc(colRef, {
          ...docData,
          createdAt: new Date().toISOString()
        });
        existingNames.add(nameKey);
      }
    }
    console.log('Seeded doctors successfully to Firebase Firestore without duplicates.');
    return true;
  } catch (error) {
    console.error('Error seeding doctors to Firestore:', error);
    return false;
  }
};

// ==========================================
// SERVICES (Stored in Firestore 'services')
// ==========================================

export const getServices = async () => {
  let list = [];
  try {
    const colRef = collection(db, 'services');
    const snapshot = await getDocs(colRef);
    
    if (snapshot.empty) {
      console.log('Firestore "services" collection is empty. Auto-seeding initial services...');
      await seedServicesToFirebase();
      const newSnapshot = await getDocs(colRef);
      list = newSnapshot.docs.map(mapDoc);
    } else {
      list = snapshot.docs.map(mapDoc);
    }
  } catch (error) {
    console.error('Error fetching services from Firestore:', error);
    list = DEFAULT_SERVICES.map((s, i) => ({ id: `svc-${i + 1}`, _id: `svc-${i + 1}`, ...s }));
  }

  // Strictly deduplicate by service title
  const seenTitles = new Set();
  const uniqueServices = [];
  for (const svc of list) {
    const titleKey = (svc.title || '').trim().toLowerCase();
    if (!titleKey || seenTitles.has(titleKey)) continue;
    seenTitles.add(titleKey);
    uniqueServices.push(svc);
  }
  return uniqueServices;
};

export const addService = async (serviceObj) => {
  try {
    const colRef = collection(db, 'services');
    const payload = {
      ...serviceObj,
      createdAt: new Date().toISOString()
    };
    const docRef = await addDoc(colRef, payload);
    return { id: docRef.id, _id: docRef.id, ...payload };
  } catch (error) {
    console.error('Error adding service to Firestore:', error);
    throw error;
  }
};

export const updateService = async (id, updatedData) => {
  try {
    const docRef = doc(db, 'services', id);
    await updateDoc(docRef, {
      ...updatedData,
      updatedAt: new Date().toISOString()
    });
    return { id, _id: id, ...updatedData };
  } catch (error) {
    console.error('Error updating service in Firestore:', error);
    throw error;
  }
};

export const deleteService = async (id) => {
  try {
    const docRef = doc(db, 'services', id);
    await deleteDoc(docRef);
    return { success: true };
  } catch (error) {
    console.error('Error deleting service from Firestore:', error);
    throw error;
  }
};

export const seedServicesToFirebase = async () => {
  try {
    const colRef = collection(db, 'services');
    const existingSnap = await getDocs(colRef);
    const existingTitles = new Set(existingSnap.docs.map(d => (d.data().title || '').trim().toLowerCase()));

    for (const svcData of DEFAULT_SERVICES) {
      const titleKey = (svcData.title || '').trim().toLowerCase();
      if (!existingTitles.has(titleKey)) {
        await addDoc(colRef, {
          ...svcData,
          createdAt: new Date().toISOString()
        });
        existingTitles.add(titleKey);
      }
    }
    console.log('Seeded services successfully to Firebase Firestore without duplicates.');
    return true;
  } catch (error) {
    console.error('Error seeding services to Firestore:', error);
    return false;
  }
};

// ==========================================
// APPOINTMENTS (Stored in Firestore 'appointments' + Resilient Local Sync)
// ==========================================

const LOCAL_STORAGE_APPT_KEY = 'medicare_appointments_store';

const getStoredLocalAppointments = () => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = localStorage.getItem(LOCAL_STORAGE_APPT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const saveStoredLocalAppointments = (appts) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(LOCAL_STORAGE_APPT_KEY, JSON.stringify(appts));
      // Dispatch custom event for real-time same-window & cross-component updates
      window.dispatchEvent(new Event('medicare_appointment_updated'));
    }
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
};

const getAppointmentSignature = (item) => {
  if (!item) return '';
  const name = (item.patientName || '').trim().toLowerCase();
  const phone = (item.phone || '').trim().toLowerCase();
  const date = (item.date || '').trim();
  const time = (item.time || '').trim();
  const spec = (item.specialization || item.department || item.serviceName || '').trim().toLowerCase();
  return `${name}_${phone}_${date}_${time}_${spec}`;
};

export const getAppointments = async () => {
  const localList = getStoredLocalAppointments();
  let firestoreList = [];

  try {
    const colRef = collection(db, 'appointments');
    const snap = await getDocs(colRef);
    firestoreList = snap.docs.map(mapDoc);
  } catch (error) {
    console.warn('Firestore read notice (using resilient local cache):', error.message);
  }

  // Combine both sources, deduplicating by both ID AND Appointment Signature
  const seenIds = new Set();
  const seenSignatures = new Set();
  const deduplicated = [];

  // Prefer the freshest / most complete records
  const allCandidates = [...localList, ...firestoreList];

  for (const item of allCandidates) {
    if (!item) continue;
    const itemId = item.id || item._id;
    const sig = getAppointmentSignature(item);

    // If already seen by ID or by identical signature, skip duplicate
    if (itemId && seenIds.has(itemId)) {
      continue;
    }
    if (sig && seenSignatures.has(sig)) {
      continue;
    }

    if (itemId) seenIds.add(itemId);
    if (sig) seenSignatures.add(sig);
    deduplicated.push(item);
  }

  // Sort descending: newest first
  deduplicated.sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0));

  // Sync back cleaned-up deduplicated list to localStorage to purge previous duplicates
  if (localList.length > deduplicated.length) {
    saveStoredLocalAppointments(deduplicated);
  }

  return deduplicated;
};

export const getMyAppointments = async (email, userId) => {
  try {
    const all = await getAppointments();
    return all.filter(a => (email && a.email?.toLowerCase() === email.toLowerCase()) || (userId && a.userId === userId));
  } catch (error) {
    console.error('Error getting my appointments:', error);
    return [];
  }
};

export const createAppointment = async (appointmentData) => {
  const currentList = getStoredLocalAppointments();
  const incomingSig = getAppointmentSignature(appointmentData);

  // 1. Double-booking & duplicate click prevention:
  // If an appointment with identical patient, phone, date, time & specialization exists in last 60s, return existing
  if (incomingSig) {
    const existing = currentList.find(a => {
      const sig = getAppointmentSignature(a);
      return sig === incomingSig;
    });

    if (existing) {
      console.log('Duplicate booking prevented: identical appointment already exists.');
      return existing;
    }
  }

  const newId = `appt_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const payload = {
    ...appointmentData,
    id: newId,
    _id: newId,
    status: appointmentData.status || 'Scheduled',
    paymentStatus: appointmentData.paymentStatus || 'paid',
    createdAt: new Date().toISOString()
  };

  // 1. Guaranteed storage in LocalStorage
  currentList.unshift(payload);
  saveStoredLocalAppointments(currentList);

  // 2. Also sync to Firebase Firestore using explicit newId to keep IDs identical
  try {
    const docRef = doc(db, 'appointments', newId);
    await setDoc(docRef, payload);
  } catch (error) {
    console.warn('Firestore appointment sync notice (saved locally):', error.message);
  }

  return payload;
};

export const updateAppointmentStatus = async (id, status) => {
  // Update in local store
  const localList = getStoredLocalAppointments();
  const updatedLocal = localList.map(a => 
    (a.id === id || a._id === id) ? { ...a, status, updatedAt: new Date().toISOString() } : a
  );
  saveStoredLocalAppointments(updatedLocal);

  // Try updating Firestore
  try {
    const docRef = doc(db, 'appointments', id);
    await updateDoc(docRef, { status, updatedAt: new Date().toISOString() });
  } catch (error) {
    console.warn('Firestore status update notice (updated locally):', error.message);
  }

  return { id, status };
};

export const deleteAppointment = async (id) => {
  // Delete from local store
  const localList = getStoredLocalAppointments();
  const updatedLocal = localList.filter(a => a.id !== id && a._id !== id);
  saveStoredLocalAppointments(updatedLocal);

  // Try deleting from Firestore
  try {
    const docRef = doc(db, 'appointments', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.warn('Firestore delete notice:', error.message);
  }

  return { success: true, id };
};

export const isServiceAppointment = (appt) => {
  if (!appt) return false;
  const target = (appt.specialization || appt.department || appt.serviceName || '').toLowerCase().trim();
  
  // Explicit services categories requested: X-Ray & Radiology, General Checkup, ENT, Laboratory Tests
  if (
    target.includes('x-ray') || 
    target.includes('radiology') || 
    target.includes('general') || 
    target.includes('checkup') || 
    target.includes('ent') || 
    target.includes('ear') || 
    target.includes('throat') || 
    target.includes('laborat') || 
    target.includes('lab') || 
    target.includes('patholog') ||
    target.includes('test')
  ) {
    return true;
  }

  // If no doctor is assigned, it's also categorized as a service booking
  return !appt.doctorName;
};

export const getDoctorAppointments = async () => {
  const all = await getAppointments();
  return all.filter(a => !isServiceAppointment(a));
};

export const getServiceAppointments = async () => {
  const all = await getAppointments();
  return all.filter(isServiceAppointment);
};

// ==========================================
// USER PROFILES & AUTH SYNC (Firestore 'users')
// ==========================================

export const syncUserProfile = async (firebaseUser, extra = {}) => {
  if (!firebaseUser) return null;
  try {
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const snap = await getDoc(userDocRef);
    
    // Check for admin role
    const adminEmails = ['bhupeshsaini112@gmail.com', 'admin@medicare.com'];
    const isAdmin = adminEmails.includes(firebaseUser.email?.toLowerCase());

    if (snap.exists()) {
      const data = snap.data();
      const updated = {
        name: extra.customName || data.name || firebaseUser.displayName || firebaseUser.email?.split('@')[0],
        phone: extra.customPhone || data.phone || firebaseUser.phoneNumber || '',
        photoURL: firebaseUser.photoURL || data.photoURL || '',
        lastLogin: new Date().toISOString()
      };
      if (isAdmin && data.role !== 'admin') {
        updated.role = 'admin';
      }
      await updateDoc(userDocRef, updated);
      return { id: firebaseUser.uid, _id: firebaseUser.uid, ...data, ...updated };
    } else {
      const newUser = {
        uid: firebaseUser.uid,
        name: extra.customName || firebaseUser.displayName || firebaseUser.email?.split('@')[0],
        email: firebaseUser.email,
        phone: extra.customPhone || firebaseUser.phoneNumber || '',
        photoURL: firebaseUser.photoURL || '',
        role: isAdmin ? 'admin' : 'user',
        registrationFeePaid: false,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString()
      };
      await setDoc(userDocRef, newUser);
      return { id: firebaseUser.uid, _id: firebaseUser.uid, ...newUser };
    }
  } catch (error) {
    console.error('Error syncing user profile with Firestore:', error);
    return {
      uid: firebaseUser.uid,
      id: firebaseUser.uid,
      _id: firebaseUser.uid,
      email: firebaseUser.email,
      name: firebaseUser.displayName || firebaseUser.email?.split('@')[0],
      role: 'user'
    };
  }
};

export const getUserProfile = async (uid) => {
  try {
    const userDocRef = doc(db, 'users', uid);
    const snap = await getDoc(userDocRef);
    if (snap.exists()) return mapDoc(snap);
    return null;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }
};

export const getAllUsers = async () => {
  try {
    const colRef = collection(db, 'users');
    const snap = await getDocs(colRef);
    return snap.docs.map(mapDoc);
  } catch (error) {
    console.error('Error fetching all users from Firestore:', error);
    return [];
  }
};

export const setUserRole = async (uid, role) => {
  try {
    const userDocRef = doc(db, 'users', uid);
    await updateDoc(userDocRef, { role, updatedAt: new Date().toISOString() });
    return { success: true };
  } catch (error) {
    console.error('Error updating user role in Firestore:', error);
    throw error;
  }
};

// ==========================================
// ADMIN DASHBOARD STATS
// ==========================================

export const getAdminStats = async () => {
  try {
    const [doctors, services, appointments, users] = await Promise.all([
      getDoctors(),
      getServices(),
      getAppointments(),
      getAllUsers()
    ]);

    const totalAdmins = users.filter(u => u.role === 'admin').length;
    const paidUsers = users.filter(u => u.registrationFeePaid).length;

    return {
      totalUsers: users.length,
      totalAdmins,
      totalDoctors: doctors.length,
      totalServices: services.length,
      totalAppointments: appointments.length,
      paidUsers,
      recentAppointments: appointments.slice(0, 5),
      recentLogins: users.slice(0, 5)
    };
  } catch (error) {
    console.error('Error calculating admin stats from Firestore:', error);
    return {
      totalUsers: 0,
      totalAdmins: 0,
      totalDoctors: 0,
      totalServices: 0,
      totalAppointments: 0,
      paidUsers: 0,
      recentAppointments: [],
      recentLogins: []
    };
  }
};

// ==========================================
// IMAGE UPLOAD (Converts to Base64 data URL)
// ==========================================

export const uploadImage = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file provided'));
    const reader = new FileReader();
    reader.onload = () => {
      resolve({ url: reader.result });
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
};
