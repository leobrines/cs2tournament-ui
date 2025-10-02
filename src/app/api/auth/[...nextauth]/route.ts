import NextAuth from 'next-auth';
import Steam from 'next-auth-steam';
import { NextRequest } from 'next/server';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { prisma } from '@/lib/db';

interface SteamProfile {
  steamid: string;
  personaname: string;
  avatarfull?: string;
  email?: string;
}

async function auth(
  req: NextRequest,
  ctx: {
    params: {
      nextauth: string[]
    }
  }
) {
  return NextAuth(req, ctx, {
    adapter: PrismaAdapter(prisma),
    providers: [
      Steam(req, {
        clientSecret: process.env.STEAM_API_KEY!,
      }),
    ],
    callbacks: {
      async signIn({ user, account, profile }) {
        if (account?.provider === 'steam') {
          // Steam profile data is available in the profile object
          const steamProfile = profile as SteamProfile;
          const steamId = steamProfile?.steamid;
          const displayName = steamProfile?.personaname;
          const avatarUrl = steamProfile?.avatarfull;
          const email = steamProfile?.email;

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
              ...session.user,
              id: user.id,
              steamId: user.steamId,
              name: user.displayName,
              email: user.email,
              image: user.avatarUrl,
            } as any;
          }
        }
        return session;
      },
      async jwt({ token, account, profile }) {
        const steamProfile = profile as SteamProfile;
        if (account?.provider === 'steam' && steamProfile?.steamid) {
          const user = await prisma.user.findUnique({
            where: { steamId: steamProfile.steamid },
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
      signIn: '/signin',
      error: '/error',
    },
    session: {
      strategy: 'jwt',
    },
    secret: process.env.NEXTAUTH_SECRET,
  });
}

export { auth as GET, auth as POST };
