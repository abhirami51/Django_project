import NextAuth from "next-auth";
import { authOptions } from "../../../lib/auth"; // relative path to auth.js

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
