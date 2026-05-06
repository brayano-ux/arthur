export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  
  // Debug logging
  console.log('Environment variables:', {
    VITE_OAUTH_PORTAL_URL: oauthPortalUrl,
    VITE_APP_ID: appId
  });
  
  // Provide fallback values if environment variables are missing
  const portalUrl = oauthPortalUrl || 'http://localhost:3001';
  const appIdValue = appId || 'test-app-id';
  
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${portalUrl}/app-auth`);
  url.searchParams.set("appId", appIdValue);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};
