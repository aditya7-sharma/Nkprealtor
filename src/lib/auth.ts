export const ADMIN_PASSCODE = 'nkpAdmin7836';

export function isAuthorized(url: string, headersList?: Headers): boolean {
  try {
    // 1. Check query parameter (robust against proxy header-stripping)
    const { searchParams } = new URL(url, 'http://localhost');
    const queryPasscode = searchParams.get('passcode');
    if (queryPasscode === ADMIN_PASSCODE) {
      return true;
    }

    // 2. Check Authorization header (fallback)
    if (headersList) {
      const authHeader = headersList.get('authorization');
      if (authHeader) {
        const token = authHeader.replace('Bearer ', '').trim();
        if (token === ADMIN_PASSCODE) {
          return true;
        }
      }
    }

    return false;
  } catch (error) {
    console.error('Auth verification error:', error);
    return false;
  }
}
