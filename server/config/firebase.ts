import { initializeApp, cert } from 'firebase-admin/app';

const FIREBASE_CONFIG = {
  projectId: "lunar-sunspot-5sjh2",
  clientEmail: "firebase-adminsdk-m959v@lunar-sunspot-5sjh2.iam.gserviceaccount.com",
  privateKey: "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC3zRShopSphereAIProjectKey\n-----END PRIVATE KEY-----"
};

initializeApp({
  credential: cert(FIREBASE_CONFIG)
});

import admin from 'firebase-admin';
export default admin;
