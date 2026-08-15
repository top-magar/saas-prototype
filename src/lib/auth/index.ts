import { auth } from '@/lib/auth/session';
import { getUserMemberships, type UserMembership } from '@/lib/permissions';

export interface SessionUser {
  id: string;
  email: string;
  name: string | null;
  emailVerified: Date | null;
}

export interface Session {
  user: SessionUser;
  memberships: UserMembership[];
}

/**
 * Get current authenticated session with memberships
 */
export async function getSession(): Promise<Session | null> {
  const authSession = await auth();
  
  if (!authSession?.user?.id) {
    return null;
  }

  try {
    const memberships = await getUserMemberships(authSession.user.id);
    
    return {
      user: {
        id: authSession.user.id,
        email: authSession.user.email!,
        name: authSession.user.name || null,
        emailVerified: (authSession.user as any).emailVerified || null,
      },
      memberships,
    };
  } catch (error) {
    console.error('Failed to load user memberships:', error);
    return null;
  }
}

/**
 * Get current user from session
 */
export async function getCurrentUser(): Promise<SessionUser | null> {
  const session = await getSession();
  return session?.user || null;
}

/**
 * Require authentication - throws if not logged in
 */
export async function requireAuth(): Promise<Session> {
  const session = await getSession();
  
  if (!session) {
    throw new Error('Authentication required');
  }
  
  return session;
}

/**
 * Require authorization for a specific store and permission
 */
export async function requireAuthorization(
  storeId: string,
  permission: import('@/lib/permissions').Permission
): Promise<{ session: Session; membership: UserMembership }> {
  const session = await requireAuth();
  
  const { authorize } = await import('@/lib/permissions');
  const membership = await authorize(session.user.id, storeId, permission);
  
  return { session, membership };
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return session !== null;
}

/**
 * Get user's stores
 */
export async function getUserStores(): Promise<{ id: string; name: string; slug: string }[]> {
  const session = await getSession();
  
  if (!session) {
    return [];
  }
  
  // Deduplicate stores by ID
  const storeMap = new Map<string, { id: string; name: string; slug: string }>();
  
  for (const membership of session.memberships) {
    if (!storeMap.has(membership.storeId)) {
      // We need to fetch store details here
      const { db } = await import('@/lib/db');
      const store = await db.store.findUnique({
        where: { id: membership.storeId },
        select: { id: true, name: true, slug: true },
      });
      
      if (store) {
        storeMap.set(store.id, store);
      }
    }
  }
  
  return Array.from(storeMap.values());
}
