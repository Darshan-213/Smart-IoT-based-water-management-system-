import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyDbd7mCvD8Tr2gQWBc4Wbhjmd8m6LEdqDI",
  databaseURL: "https://electronics-project-cb597-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "electronics-project-cb597",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get database instance
const db = getDatabase(app);

export { db };