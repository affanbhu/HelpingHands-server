import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { connectDB, client } from "../config/db.js";

export const auth = betterAuth({
  database: mongodbAdapter(await connectDB(), {
    client,
  }),

  secret: process.env.BETTER_AUTH_SECRET,

  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:5001",

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    maxPasswordLength: 128,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
      requireLocalEmailVerified: false,
    },
  },

  user: {
    additionalFields: {
      photoURL: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },

  plugins: [jwt()],

  trustedOrigins: [
    "http://localhost:3000",
    "http://localhost:5001",
    "https://helping-hands-client-eight.vercel.app",
  ],
});
