import { db } from '@/lib/db';

export type Permission = 
  | '*'
  | 'products.read'
  | 'products.write'
  | 'products.delete'
  | 'orders.read'
  | 'orders.manage'
  | 'customers.read'
  | 'customers.write'
  | 'inventory.read'
  | 'inventory.adjust'
  | 'analytics.read'
  | 'settings.read'
  | 'settings.write'
  | 'team.read'
  | 'team.write'
  | 'discounts.read'
  | 'discounts.write'
  | 'billing.read'
  | 'billing.write';

export const defaultRoles: Record<string, Permission[]> = {
  owner: ['*'],
  admin: [
    'products.read', 'products.write', 'products.delete',
    'orders.read', 'orders.manage',
    'customers.read', 'customers.write',
    'inventory.read', 'inventory.adjust',
    'analytics.read',
    'settings.read', 'settings.write',
    'team.read', 'team.write',
    'discounts.read', 'discounts.write',
    'billing.read',
  ],
  manager: [
    'products.read', 'products.write',
    'orders.read', 'orders.manage',
    'customers.read', 'customers.write',
    'inventory.read', 'inventory.adjust',
    'analytics.read',
    'settings.read',
    'discounts.read',
  ],
  staff: [
    'products.read',
    'orders.read', 'orders.manage',
    'customers.read',
    'inventory.read',
  ],
};

export class AuthorizationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthorizationError';
  }
}

export class ForbiddenError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ForbiddenError';
  }
}

export interface UserMembership {
  userId: string;
  organizationId: string;
  storeId: string;
  roleId: string;
  permissions: Permission[];
}

/**
 * Get all stores a user has access to with their permissions
 */
export async function getUserMemberships(userId: string): Promise<UserMembership[]> {
  const memberships = await db.membership.findMany({
    where: { userId },
    include: {
      organization: {
        include: {
          stores: true,
        },
      },
      role: true,
    },
  });

  return memberships.flatMap((membership) => {
    return membership.organization.stores.map((store) => ({
      userId: membership.userId,
      organizationId: membership.organizationId,
      storeId: store.id,
      roleId: membership.roleId,
      permissions: membership.role.permissions as Permission[],
    }));
  });
}

/**
 * Check if user has permission for a specific store
 */
export function hasPermission(
  userPermissions: Permission[],
  requiredPermission: Permission
): boolean {
  if (userPermissions.includes('*')) {
    return true;
  }
  return userPermissions.includes(requiredPermission);
}

/**
 * Authorize user action on a store resource
 * Throws AuthorizationError or ForbiddenError if not authorized
 */
export async function authorize(
  userId: string,
  storeId: string,
  requiredPermission: Permission
): Promise<UserMembership> {
  const memberships = await getUserMemberships(userId);
  
  const membership = memberships.find((m) => m.storeId === storeId);
  
  if (!membership) {
    throw new AuthorizationError('No access to this store');
  }
  
  if (!hasPermission(membership.permissions, requiredPermission)) {
    throw new ForbiddenError(`Missing permission: ${requiredPermission}`);
  }
  
  return membership;
}

/**
 * Get user's membership for a specific store without throwing
 */
export async function getMembership(
  userId: string,
  storeId: string
): Promise<UserMembership | null> {
  const memberships = await getUserMemberships(userId);
  return memberships.find((m) => m.storeId === storeId) || null;
}

/**
 * Check if user can access a store (read permission)
 */
export async function canAccessStore(
  userId: string,
  storeId: string
): Promise<boolean> {
  try {
    await authorize(userId, storeId, 'products.read');
    return true;
  } catch {
    return false;
  }
}
