import { Account, Client, Databases } from "react-native-appwrite";

const PROJECTID = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID as string;
const ENDPOINT = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT as string;
const PLATFORM = process.env.EXPO_PUBLIC_APPWRITE_PLATFORM as string;

export const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECTID).setPlatform(PLATFORM);

export const account = new Account(client)