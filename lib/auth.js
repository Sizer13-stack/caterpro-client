import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { jwt } from 'better-auth/plugins';
import { MongoClient } from 'mongodb';

const db = new MongoClient(process.env.MONGODB_URI).db(process.env.DB_NAME);

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
    socialProviders: { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } },
  account: { accountLinking: { enabled: true, trustedProviders: ['google'] } },
  user: { additionalFields: {
    role: { type: 'string', defaultValue: 'customer', input: false },
    active: { type: 'boolean', defaultValue: true, input: false }
  } },
  plugins: [jwt()]
});
