'use client';
import {
  Firestore, // Import types for hinting
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  serverTimestamp,
  type DocumentReference,
  type CollectionReference,
  type SetOptions,
} from 'firebase/firestore';

/**
 * Initiates a non-blocking `addDoc` operation.
 * It sends the write operation to the background and relies on a listener for UI updates.
 *
 * @param {CollectionReference} collectionRef - The reference to the Firestore collection.
 * @param {object} data - The data to be added to the new document.
 */
export function addDocumentNonBlocking<T extends object>(collectionRef: CollectionReference, data: T): void {
  // CRITICAL: Call addDoc directly. Do NOT use 'await addDoc(...)'.
  // This sends the write to the background. UI updates are handled by the real-time listener.
  addDoc(collectionRef, {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

/**
 * Initiates a non-blocking `setDoc` operation (create or overwrite).
 *
 * @param {DocumentReference} docRef - The reference to the Firestore document.
 * @param {object} data - The data to be set in the document.
 * @param {SetOptions} [options] - Optional settings, like { merge: true }.
 */
export function setDocumentNonBlocking<T extends object>(
  docRef: DocumentReference,
  data: T,
  options?: SetOptions
): void {
  // CRITICAL: Call setDoc directly. Do NOT use 'await setDoc(...)'.
  const dataWithTimestamp = {
    ...data,
    updatedAt: serverTimestamp(),
  };

  if (options && options.merge) {
    // For merge, we don't want to overwrite createdAt
    setDoc(docRef, dataWithTimestamp, { merge: true });
  } else {
    // For a full overwrite, include createdAt
    setDoc(docRef, { ...dataWithTimestamp, createdAt: serverTimestamp() });
  }
}

/**
 * Initiates a non-blocking `updateDoc` operation.
 *
 * @param {DocumentReference} docRef - The reference to the Firestore document.
 * @param {object} data - The fields to update in the document.
 */
export function updateDocumentNonBlocking<T extends object>(docRef: DocumentReference, data: T): void {
  // CRITICAL: Call updateDoc directly. Do NOT use 'await updateDoc(...)'.
  updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Initiates a non-blocking `deleteDoc` operation.
 *
 * @param {DocumentReference} docRef - The reference to the Firestore document to be deleted.
 */
export function deleteDocumentNonBlocking(docRef: DocumentReference): void {
  // CRITICAL: Call deleteDoc directly. Do NOT use 'await deleteDoc(...)'.
  deleteDoc(docRef);
}
