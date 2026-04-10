import { initializeApp } from 'firebase/app'
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from 'firebase/auth'
import { getFirestore, collection, doc, setDoc, getDoc, addDoc } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDuM9XWz1Duo4EHV9j7dypO0m3VVJykjmo',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'tripsyncai-10a04.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'tripsyncai-10a04',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'tripsyncai-10a04.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '506841818123',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:506841818123:web:1b8dd82f715c3dec45130e',
}

// Initialize Firebase app
const firebaseApp = initializeApp(firebaseConfig)

// Firebase Auth reference
const auth = getAuth(firebaseApp)

const googleProvider = new GoogleAuthProvider()

// Firestore database reference
const db = getFirestore(firebaseApp)

/**
 * Placeholder: Login with email/password.
 */
export async function loginWithEmail(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
}

/**
 * Placeholder: Create a new user account.
 */
export async function registerWithEmail(email, password) {
  return createUserWithEmailAndPassword(auth, email, password)
}

/**
 * Placeholder: Sign in with Google.
 */
export async function loginWithGoogle() {
  return signInWithPopup(auth, googleProvider)
}

/**
 * Placeholder: Sign out current user.
 */
export async function logoutUser() {
  return signOut(auth)
}

/**
 * Listener for Firebase auth state changes.
 */
export function onAuthStateChangedListener(callback) {
  return onAuthStateChanged(auth, callback)
}

/**
 * Placeholder: Save itinerary data for a user.
 * Replace with your own collection/document structure.
 */
export async function saveItinerary(userId, itinerary) {
  const itineraryRef = doc(db, 'users', userId, 'itineraries', 'latest')
  await setDoc(itineraryRef, {
    ...itinerary,
    updatedAt: new Date().toISOString(),
  })
  return itineraryRef
}

/**
 * Placeholder: Read itinerary data for a user.
 */
export async function loadItinerary(userId) {
  const itineraryRef = doc(db, 'users', userId, 'itineraries', 'latest')
  const snapshot = await getDoc(itineraryRef)
  return snapshot.exists() ? snapshot.data() : null
}

/**
 * Placeholder: Add a new trip request to a collection.
 */
export async function addTripRequest(data) {
  const requestsRef = collection(db, 'tripRequests')
  return addDoc(requestsRef, {
    ...data,
    createdAt: new Date().toISOString(),
  })
}

export { firebaseConfig, firebaseApp, db, auth }
