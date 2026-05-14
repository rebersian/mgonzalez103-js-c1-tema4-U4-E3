import { getCurrentUser, type Role } from '../services/user.service';
import type { RouteLocationNormalized } from 'vue-router';

export function roleGuard(to: RouteLocationNormalized) {
  const user = getCurrentUser();

  if (!user.isAuthenticated) {
    return '/forbidden';
  }

  const requiredRole = to.meta.roles as Role | undefined;

  if (requiredRole && !requiredRole.includes(user.role)) {
    return '/forbidden';
  }

  return true;
}
