import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from './firebase'

// ── Types ──────────────────────────────────────────────

export interface UserProfile {
  id: string
  username: string
  email: string
  displayName: string
  avatar: string | null
  plan: 'free' | 'premium'
  createdAt: number
}

// ── Providers ──────────────────────────────────────────

const googleProvider = new GoogleAuthProvider()

// ── Firestore helpers ──────────────────────────────────

/** Create or update a user profile document in Firestore */
async function upsertUserProfile(
  firebaseUser: FirebaseUser,
  extra?: { username?: string; displayName?: string }
): Promise<UserProfile> {
  const ref = doc(db, 'users', firebaseUser.uid)
  const snap = await getDoc(ref)

  if (snap.exists()) {
    // Return existing profile
    return snap.data() as UserProfile
  }

  // Create new profile
  const profile: UserProfile = {
    id: firebaseUser.uid,
    username: extra?.username || firebaseUser.email?.split('@')[0] || 'user',
    email: firebaseUser.email || '',
    displayName: extra?.displayName || firebaseUser.displayName || 'User',
    avatar: firebaseUser.photoURL || null,
    plan: 'free',
    createdAt: Date.now(),
  }

  await setDoc(ref, profile)
  return profile
}

/** Fetch an existing user profile from Firestore */
export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  return snap.exists() ? (snap.data() as UserProfile) : null
}

// ── Auth actions ───────────────────────────────────────

/** Sign up with email & password, then create Firestore profile */
export async function signUpWithEmail(
  name: string,
  username: string,
  email: string,
  password: string
): Promise<UserProfile> {
  const cred = await createUserWithEmailAndPassword(auth, email, password)

  // Set Firebase Auth display name
  await updateProfile(cred.user, { displayName: name })

  // Create Firestore profile
  return upsertUserProfile(cred.user, { username, displayName: name })
}

/** Sign in with email & password */
export async function signInWithEmail(
  email: string,
  password: string
): Promise<UserProfile> {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return upsertUserProfile(cred.user)
}

/** Sign in with Google popup */
export async function signInWithGoogle(): Promise<UserProfile> {
  const cred = await signInWithPopup(auth, googleProvider)
  return upsertUserProfile(cred.user)
}

/** Sign the user out */
export async function signOutUser(): Promise<void> {
  await signOut(auth)
}

/** Send a password reset email */
export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email)
}
