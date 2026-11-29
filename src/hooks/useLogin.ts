import { useEffect, useState, useCallback, useRef } from 'react';
import { authenticate } from '../auth/cognito';
import {
  Providers,
  SetCredentialsHandler,
  SetUserHandler,
  User,
} from '../auth/types';
import useTwitter from '../auth/useTwitter';
import useFacebook from '../auth/useFacebook';
import useGoogle from '../auth/useGoogle';
import useGitHub from '../auth/useGithub';

// Max time to wait for a social provider to report login status.
// Third-party SDKs can be blocked or hang; guests must still get credentials
// (otherwise comments and other API-backed content never load).
const PROVIDER_INIT_TIMEOUT_MS = 5000;

const withTimeout = (
  name: string,
  init: () => Promise<boolean>
): Promise<boolean> =>
  new Promise<boolean>((resolve) => {
    const timer = setTimeout(() => {
      console.warn(`${name} auth did not initialize in time, skipping`);
      resolve(false);
    }, PROVIDER_INIT_TIMEOUT_MS);

    Promise.resolve()
      .then(init)
      .then(
        (result) => resolve(result),
        (error) => {
          console.error(`${name} auth failed to initialize`, error);
          resolve(false);
        }
      )
      .finally(() => clearTimeout(timer));
  });

export const useLogin = (
  user: User | null,
  setUser: SetUserHandler,
  setCredentialsRaw: SetCredentialsHandler
) => {
  const [loginError, setLoginError] = useState<string | null>(null);

  // Tracks whether a social provider has supplied credentials, so that
  // late-arriving guest credentials never overwrite a signed-in session.
  const hasSocialCredentials = useRef(false);

  const setCredentials = useCallback(
    (credentials) => {
      hasSocialCredentials.current = !!credentials;
      setCredentialsRaw(credentials);
    },
    [setCredentialsRaw]
  );

  const { facebookInit, facebookLogin, facebookLogout } = useFacebook(
    setUser,
    setCredentials,
    setLoginError
  );

  const { googleInit, googleLogin, googleLogout } = useGoogle(
    setUser,
    setCredentials,
    setLoginError
  );

  const { twitterInit, twitterLogin, twitterLogout } = useTwitter(
    setUser,
    setCredentials,
    setLoginError
  );

  const { gitHubInit, gitHubLogin, gitHubLogout } = useGitHub(
    setUser,
    setCredentials,
    setLoginError
  );

  useEffect(() => {
    const initProviders = async (): Promise<boolean> => {
      if (await withTimeout('Facebook', facebookInit)) return true;
      if (await withTimeout('Google', googleInit)) return true;
      if (await withTimeout('Twitter', twitterInit)) return true;
      if (await withTimeout('GitHub', gitHubInit)) return true;
      return false;
    };

    initProviders()
      .then((hasSocialAccount) => {
        if (hasSocialAccount) return;
        console.debug({ hasSocialAccount });
        return authenticate(null, null, null).then((guestCredentials) => {
          console.debug({ guestCredentials });
          if (!hasSocialCredentials.current) setCredentialsRaw(guestCredentials);
        });
      })
      .catch((error) => console.error('guest authentication failed', error));
  }, [setCredentialsRaw]);

  const handleLogoutAll = useCallback(() => {
    try {
      facebookLogout();
    } catch (e) {
      console.error('failed facebook logout', e);
    }

    try {
      googleLogout();
    } catch (e) {
      console.error('failed google logout', e);
    }

    try {
      twitterLogout();
    } catch (e) {
      console.error('failed twitter logout', e);
    }

    try {
      gitHubLogout();
    } catch (e) {
      console.error('failed github logout', e);
    }

    return true;
  }, [facebookLogout, googleLogout, twitterLogout, gitHubLogout]);

  const handleFacebookLogin = useCallback(
    () => handleLogoutAll() && facebookLogin(),
    [handleLogoutAll, facebookLogin]
  );

  const handleGoogleLogin = useCallback(
    () => handleLogoutAll() && googleLogin(),
    [handleLogoutAll, googleLogin]
  );

  const handleTwitterLogin = useCallback(
    () => handleLogoutAll() && twitterLogin(),
    [handleLogoutAll, twitterLogin]
  );

  const handleGithubLogin = useCallback(
    () => handleLogoutAll() && gitHubLogin(),
    [handleLogoutAll, gitHubLogin]
  );

  const handleLogout = () => {
    if (user) {
      try {
        switch (user.provider) {
          case Providers.Facebook:
            facebookLogout();
            break;
          case Providers.Google:
            googleLogout();
            break;
          case Providers.Twitter:
            twitterLogout();
            break;
          case Providers.GitHub:
            gitHubLogout();
            break;
        }
      } catch (e) {
        console.error('logout failed', e);
      }
    }
  };

  return {
    handleFacebookLogin,
    handleGoogleLogin,
    handleTwitterLogin,
    handleGithubLogin,
    handleLogout,
    loginError,
  };
};
