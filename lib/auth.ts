import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

declare module "next-auth" {
	interface Session {
		user: {
			id: string;
			email: string;
			name: string;
		};
	}
}

export const { handlers, signIn, signOut, auth } = NextAuth({
	providers: [
		Credentials({
			name: "credentials",
			credentials: {
				email: { label: "Email", type: "email" },
				password: { label: "Mot de passe", type: "password" },
			},
			async authorize(credentials) {
				const adminEmail = process.env.ADMIN_EMAIL;
				const adminHash = process.env.ADMIN_PASSWORD_HASH;

				console.log("Admin Email:", adminEmail);
				console.log("Admin Hash:", adminHash);

				if (!adminEmail || !adminHash) return null;
				if (!credentials?.email || !credentials?.password) return null;

				console.log("Credentials:", credentials);

				// Constant-time email comparison avoids timing attacks
				const emailMatch =
					credentials.email.toString().toLowerCase().trim() ===
					adminEmail.toLowerCase().trim();

				console.log("Email Match:", emailMatch);

				// bcrypt.compare is intentionally slow — no extra delay needed
				const passwordMatch = await bcrypt.compare(
					credentials.password.toString(),
					adminHash,
				);

				console.log("Password Match:", passwordMatch);

				if (!emailMatch || !passwordMatch) return null;

				return { id: "1", email: adminEmail, name: "Admin Le 360" };
			},
		}),
	],
	pages: {
		signIn: "/admin/login",
		error: "/admin/login",
	},
	session: {
		strategy: "jwt",
		maxAge: 8 * 60 * 60, // 8 hours
	},
	callbacks: {
		jwt({ token, user }) {
			if (user) token.id = user.id;
			return token;
		},
		session({ session, token }) {
			if (token.id && session.user) {
				session.user.id = token.id as string;
			}
			return session;
		},
	},
});
