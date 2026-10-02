import { auth } from '../firebase';

const API_URL = 'http://localhost:5000/api';

const getHeaders = async () => {
  const token = auth.currentUser ? await auth.currentUser.getIdToken() : null;
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

export const getDoctors = async () => {
  const res = await fetch(`${API_URL}/doctors`, { headers: await getHeaders() });
  return await res.json();
};

export const getDoctorById = async (id) => {
  const res = await fetch(`${API_URL}/doctors/${id}`, { headers: await getHeaders() });
  return await res.json();
};

export const addDoctor = async (doctorObj) => {
  const res = await fetch(`${API_URL}/doctors`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify(doctorObj)
  });
  return await res.json();
};

export const deleteDoctor = async (id) => {
  const res = await fetch(`${API_URL}/doctors/${id}`, {
    method: 'DELETE',
    headers: await getHeaders()
  });
  return await res.json();
};

export const updateDoctor = async (id, updatedData) => {
  const res = await fetch(`${API_URL}/doctors/${id}`, {
    method: 'PUT',
    headers: await getHeaders(),
    body: JSON.stringify(updatedData)
  });
  return await res.json();
};

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  
  const token = auth.currentUser ? await auth.currentUser.getIdToken() : null;
  
  const res = await fetch(`${API_URL}/upload`, {
    method: 'POST',
    headers: {
      ...(token && { 'Authorization': `Bearer ${token}` })
    },
    body: formData
  });
  return await res.json();
};

export const getServices = async () => {
  const res = await fetch(`${API_URL}/services`, { headers: await getHeaders() });
  return await res.json();
};

export const addService = async (serviceObj) => {
  const res = await fetch(`${API_URL}/services`, {
    method: 'POST',
    headers: await getHeaders(),
    body: JSON.stringify(serviceObj)
  });
  return await res.json();
};

export const deleteService = async (id) => {
  const res = await fetch(`${API_URL}/services/${id}`, {
    method: 'DELETE',
    headers: await getHeaders()
  });
  return await res.json();
};

export const updateService = async (id, updatedData) => {
  const res = await fetch(`${API_URL}/services/${id}`, {
    method: 'PUT',
    headers: await getHeaders(),
    body: JSON.stringify(updatedData)
  });
  return await res.json();
};

export const getAppointments = async () => {
  const res = await fetch(`${API_URL}/appointments`, { headers: await getHeaders() });
  return await res.json();
};
