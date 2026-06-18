/**
 * JWT Token utilities
 */

export interface JwtPayload {
  role?: string;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string;
  sub?: string;
  iat?: number;
  exp?: number;
  [key: string]: any;
}

/**
 * Decode JWT payload (without verification - client-side only)
 */
export const decodeJwt = (token: string): JwtPayload | null => {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
};

/**
 * Get user role from JWT token
 */
export const getRoleFromToken = (token?: string | null): string => {
  const jwt = token || localStorage.getItem("jwt");
  if (!jwt) return "reader";

  const payload = decodeJwt(jwt);
  if (!payload) return "reader";

  // Try multiple possible role claim names (ASP.NET uses full URIs)
  const role = payload.role ||
    payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ||
    "reader";

  return String(role).toLowerCase();
};

/**
 * Get username from JWT token
 */
export const getUsernameFromToken = (token?: string | null): string | null => {
  const jwt = token || localStorage.getItem("jwt");
  if (!jwt) return null;

  const payload = decodeJwt(jwt);
  if (!payload) return null;

  return payload.sub || payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/nameidentifier"] || null;
};

/**
 * Check if token is expired
 */
export const isTokenExpired = (token?: string | null): boolean => {
  const jwt = token || localStorage.getItem("jwt");
  if (!jwt) return true;

  const payload = decodeJwt(jwt);
  if (!payload || !payload.exp) return true;

  return Date.now() >= payload.exp * 1000;
};

/**
 * Check if user has specific role
 */
export const hasRole = (requiredRole: string, token?: string | null): boolean => {
  const role = getRoleFromToken(token);
  const required = requiredRole.toLowerCase();

  if (required === "admin") {
    return role === "admin";
  }
  if (required === "editor") {
    return role === "admin" || role === "editor";
  }
  return true; // reader role accessible to all
};
