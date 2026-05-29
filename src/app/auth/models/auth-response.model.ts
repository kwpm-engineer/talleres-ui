/**
 * Response model from the authentication API
 */
export interface AuthResponse {
  token: string;
  type?: string; // e.g., 'Bearer'
  username?: string;
  email?: string;
  id?: number;
}
