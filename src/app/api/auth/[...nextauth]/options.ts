import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import ConnectDB from "@/dbConfig/dbConfig";
import UserModel from "@/model/user.model";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(
        credentials: Record<"email" | "password", string> | undefined
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ): Promise<any> {
        if (!credentials) {
          throw new Error("Credentials are required.");
        }
        await ConnectDB();
        try {
          const user = await UserModel.findOne({
            $or: [
              { email: credentials?.email },
              {
                password: credentials?.password,
              },
            ],
          });
          if (!user) {
            throw new Error("No user Found with this email.");
          }
          if (!user.isVerified) {
            throw new Error("No user found with this email");
          }
          const isPassword = await bcrypt.compare(
            credentials.password,
            user.password
          );
          if (isPassword) {
            return user;
          } else {
            throw new Error("Incorrect Password");
          }
        } catch (error) {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          //@ts-expect-error
          throw new Error(error.message || "Authorization failed.");
        }
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token) {
        session.user._id = token._id;
        session.user.isVerified = token.isVerified;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id?.toString();
        token.isVerified = user.isVerified;
      }
      return token;
    },
  },
  pages: {
    signIn: "/sign-in",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXT_AUTH_SECRET,
};
