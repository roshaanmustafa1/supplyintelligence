/**
 * Role hierarchy shared by server authorization (lib/authorization.ts)
 * and client-side navigation filtering. Client-side filtering only
 * hides links; the server-side requireRole() checks are the actual
 * access control.
 */

// Role hierarchy — higher index = more permissions
export const ROLES = ['VIEWER', 'AUTHOR', 'EDITOR', 'ADMIN', 'SUPER_ADMIN'] as const
export type Role = (typeof ROLES)[number]

/**
 * Returns true if the given role has at least the required level.
 * Unknown roles fail closed.
 */
export function hasRole(userRole: string | null | undefined, requiredRole: Role): boolean {
  if (!userRole) return false
  const userIdx = ROLES.indexOf(userRole as Role)
  const reqIdx = ROLES.indexOf(requiredRole)
  return userIdx >= 0 && userIdx >= reqIdx
}
