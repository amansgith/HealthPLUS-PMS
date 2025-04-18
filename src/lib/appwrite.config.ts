import * as sdk from 'node-appwrite';

const PROJECT_ID = process.env.NEXT_PUBLIC_PROJECT_ID || '';
const API_KEY = process.env.NEXT_PUBLIC_API_KEY || '';
const DATABASE_ID = process.env.DATABASE_ID || '';
const PATIENT_COLLECTION_ID = process.env.PATIENT_COLLECTION_ID || '';
const DOCTOR_COLLECTION_ID = process.env.DOCTOR_COLLECTION_ID || '';
const APPOINTMENT_COLLECTION_ID = process.env.APPOINTMENT_COLLECTION_ID || '';
const NEXT_PUBLIC_STORAGE_ID = process.env.NEXT_PUBLIC_STORAGE_ID || '';

console.log(PROJECT_ID)

const client = new sdk.Client()
    .setEndpoint('https://cloud.appwrite.io/v1')
    .setProject(PROJECT_ID)
    .setKey(API_KEY)


export const databases = new sdk.Databases(client);
export const storage = new sdk.Storage(client);
export const users = new sdk.Users(client);
export const messaging = new sdk.Messaging(client);