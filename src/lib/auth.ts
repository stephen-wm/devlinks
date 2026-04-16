import { betterAuth, BetterAuthOptions } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '@/db'

export const config = {
  database: drizzleAdapter(db, {
    provider: 'pg'
  }),
  emailAndPassword: {
    enabled: true
  },
  session: {
    cookieCache: {
        enabled: true,
        maxAge:60 * 5,
    }
  },
  user: {
    additionalFields: {
      username: {
        type: 'string',
        required: false,
        unique: true,
        returned: true
      },
      bio: {
        type: 'string',
        required: false,
        returned: true
      }
    }
  }
} satisfies BetterAuthOptions;

export const auth = betterAuth(config) as ReturnType<typeof betterAuth<typeof config>>
