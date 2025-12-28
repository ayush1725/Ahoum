import { jwtDecode } from 'jwt-decode';

// Keys for localStorage
const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

/**
 * Stores both tokens in localStorage upon login.
 */
export function setTokens(access: string, refresh: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(ACCESS_TOKEN_KEY, access);
    localStorage.setItem(REFRESH_TOKEN_KEY, refresh);
  }
}

/**
 * Retrieves the access token for API requests.
 */
export function getAccessToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }
  return null;
}

/**
 * Retrieves the refresh token.
 */
export function getRefreshToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }
  return null;
}

/**
 * Removes all tokens and logs the user out.
 */
export function removeTokens() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
}

/**
 * Decodes the access token to get user data (id, email, role).
 */
export function getUserFromToken() {
  const token = getAccessToken();
  if (!token) return null;
  try {
    // Cast to 'any' or define a specific User interface based on your Django payload
    return jwtDecode(token) as any;
  } catch {
    return null;
  }
}

/**
 * Helper to check if the user is currently logged in.
 */
export function isAuthenticated(): boolean {
  const token = getAccessToken();
  if (!token) return false;
  
  try {
    const decoded: any = jwtDecode(token);
    // Check if token is expired (exp is in seconds, Date.now() in ms)
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}