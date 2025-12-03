// firebaseService.js
import { db } from '../firebase/config';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { universityData } from '../data/universityData';

// Initialize database with university data
export const initializeDatabase = async () => {
  try {
    const docRef = doc(db, 'university', 'data');
    await setDoc(docRef, universityData);
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
  }
};

// Get university data
export const getUniversityData = async () => {
  try {
    const docRef = doc(db, 'university', 'data');
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      // Initialize if doesn't exist
      await initializeDatabase();
      return universityData;
    }
  } catch (error) {
    console.error('Error getting data:', error);
    return universityData; // Fallback to local data
  }
};

// Search for locations
export const searchLocations = async (query) => {
  const data = await getUniversityData();
  const searchTerm = query.toLowerCase();
  
  const results = {
    campuses: [],
    locations: [],
    departments: [],
    contacts: []
  };
  
  // Search campuses
  results.campuses = data.campuses.filter(campus =>
    campus.name.toLowerCase().includes(searchTerm) ||
    campus.description.toLowerCase().includes(searchTerm)
  );
  
  // Search locations within campuses
  data.campuses.forEach(campus => {
    const matchingLocations = campus.locations.filter(location =>
      location.name.toLowerCase().includes(searchTerm) ||
      location.description.toLowerCase().includes(searchTerm) ||
      location.type.toLowerCase().includes(searchTerm)
    );
    results.locations.push(...matchingLocations);
  });
  
  // Search departments
  results.departments = data.departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm) ||
    dept.building.toLowerCase().includes(searchTerm)
  );
  
  // Search contacts
  results.contacts = data.contacts.filter(contact =>
    contact.department.toLowerCase().includes(searchTerm)
  );
  
  return results;
};