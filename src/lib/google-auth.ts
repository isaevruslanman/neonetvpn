// Google OAuth 2.0 configuration
// To set up: https://console.cloud.google.com/apis/credentials
// 1. Create a project
// 2. Enable "Google Identity" API
// 3. Create OAuth 2.0 Client ID (Web application)
// 4. Add your Vercel URL to "Authorized JavaScript origins"
// 5. Add your Vercel URL + /auth/callback to "Authorized redirect URIs"
// 6. Replace the CLIENT_ID below

export const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';

export interface GoogleUser {
  sub: string;
  name: string;
  given_name: string;
  family_name: string;
  picture: string;
  email: string;
  email_verified: boolean;
  locale: string;
}

export function initGoogleAuth(): Promise<typeof google> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return reject('No window');
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.defer = true;
    s.onload = () => resolve((window as unknown as { google: typeof google }).google);
    s.onerror = () => reject('Failed to load Google SDK');
    document.head.appendChild(s);
  });
}

export async function googleSignIn(): Promise<GoogleUser | null> {
  try {
    if (GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID') {
      // Demo mode: open Google sign-in page
      const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent('demo')}&redirect_uri=${encodeURIComponent(window.location.origin + '/auth/callback')}&response_type=token&scope=${encodeURIComponent('openid email profile')}&access_type=offline`;
      window.open(authUrl, '_blank', 'width=500,height=600');
      return null;
    }

    await initGoogleAuth();

    // @ts-expect-error google.accounts.oauth2
    const tokenResponse = await window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'openid email profile',
      callback: () => {},
    });

    return new Promise((resolve) => {
      tokenResponse.callback = (response: { access_token: string }) => {
        if (response.access_token) {
          fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${response.access_token}` },
          })
            .then(r => r.json())
            .then((user: GoogleUser) => resolve(user))
            .catch(() => resolve(null));
        } else {
          resolve(null);
        }
      };
      tokenResponse.requestAccessToken();
    });
  } catch {
    return null;
  }
}
