import mongoose from 'mongoose';
import { env } from './env';

export const connectDatabase = async (): Promise<void> => {
  const { MONGO_URI } = env;
  if (!MONGO_URI) {
    throw new Error('MONGO_URI is required to connect to the Crewbella database');
  }
  await mongoose.connect(MONGO_URI);
  console.info('Connected to Crewbella MongoDB');
};
