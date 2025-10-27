'use client';

import type { FC, PropsWithChildren } from 'react';
import { initializeFirebase, FirebaseProvider } from '@/firebase';

// Initialize Firebase and get the SDK instances.
const { firebaseApp, firestore, auth } = initializeFirebase();

/**
 * A client-side component that initializes Firebase and provides it to the app.
 * This ensures that Firebase is only initialized once on the client.
 */
export const FirebaseClientProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  // Pass the initialized instances to the core FirebaseProvider.
  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      firestore={firestore}
      auth={auth}
    >
      {children}
    </FirebaseProvider>
  );
};
