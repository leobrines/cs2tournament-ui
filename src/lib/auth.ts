import { NextAuthOptions } from 'next-auth';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import SteamProvider from 'next-auth-steam';
import { prisma } from './db';

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    SteamProvider({
      clientSecret: process.env.STEAM_API_KEY!,
      callbackUrl: `${process.env.NEXTAUTH_URL}/api/auth/callback/steam`,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === 'steam') {
        // Steam profile data is available in the profile object
        const steamId = profile?.steamid;
        const displayName = profile?.personaname;
        const avatarUrl = profile?.avatarfull;
        const email = profile?.email;

        if (steamId && displayName) {
          // Update or create user in database
          await prisma.user.upsert({
            where: { steamId },
            update: {
              displayName,
              avatarUrl: avatarUrl || null,
              email: email || null,
              lastLogin: new Date(),
              isActive: true,
            },
            create: {
              steamId,
              displayName,
              avatarUrl: avatarUrl || null,
              email: email || null,
              isActive: true,
            },
          });
        }
      }
      return true;
    },
    async session({ session, token }) {
      if (token?.sub) {
        const user = await prisma.user.findUnique({
          where: { id: token.sub },
          select: {
            id: true,
            steamId: true,
            displayName: true,
            avatarUrl: true,
            email: true,
            isActive: true,
          },
        });

        if (user) {
          session.user = {
            id: user.id,
            steamId: user.steamId,
            name: user.displayName,
            email: user.email,
            image: user.avatarUrl,
          };
        }
      }
      return session;
    },
    async jwt({ token, account, profile }) {
      if (account?.provider === 'steam' && profile?.steamid) {
        const user = await prisma.user.findUnique({
          where: { steamId: profile.steamid },
          select: { id: true },
        });

        if (user) {
          token.sub = user.id;
        }
      }
      return token;
    },
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
};
