const { describeError } = require('../describeError');
const oauth = require('oauth');
const axios = require('axios');

const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID;
const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;
const GITHUB_REDIRECT_URL = process.env.GITHUB_REDIRECT_URL;

let oauthClient;

exports.initGitHub = () => {
  try {
    if (!GITHUB_CLIENT_ID || !GITHUB_CLIENT_SECRET || !GITHUB_REDIRECT_URL) {
      console.error('github environment variables are not set');
      return false;
    }

    oauthClient = new oauth.OAuth2(
      GITHUB_CLIENT_ID,
      GITHUB_CLIENT_SECRET,
      'https://github.com/',
      'login/oauth/authorize',
      'login/oauth/access_token',
    );

    return true;

  } catch (error) {
    console.error('github initialization failed', describeError(error));
    return false;
  }
};

exports.getGitHubAccessToken = (
  oauth_token,
) => (
  new Promise((resolve, reject) => {
    oauthClient.getOAuthAccessToken(
      oauth_token,
      { redirect_uri: GITHUB_REDIRECT_URL },
      (error, access_token, refresh_token, results) => {
        if (error) {
          console.error('getOAuthAccessToken failure', describeError(error));
          reject(error);
        } else if (!access_token) {
          // GitHub reports failures (e.g. bad_verification_code for an expired
          // or reused code) with HTTP 200 and an error in the response body
          const message = results?.error_description || results?.error || 'no access token received';
          console.error('getOAuthAccessToken failure', results?.error);
          reject(new Error(message));
        } else {
          resolve({
            oauth_access_token: access_token,
            oauth_refresh_token: refresh_token
          });
        }
      }
    );
  })
);

exports.getGitHubResource = (url, access_token) => {
  return axios({
    method: 'get',
    url,
    headers: {
      Authorization: `token ${access_token}`,
    },
  })
    .then((res) => {
      return res;
    })
    .catch((err) => {
      throw err;
    });
};

exports.validateGitHubToken = async (access_token) => (
  new Promise((resolve, reject) => {
    try {
      if (!this.initGitHub()) throw new Error('failed to initialize github auth');

      this.getGitHubResource(
        `https://api.github.com/user`,
        access_token
      )
        .then(({ data: { id } }) => {
          resolve({
            id,
            valid: true
          });
        })
        .catch((error) => reject(error));
    } catch (error) {
      console.error('validateGitHubToken failure', describeError(error));
      reject(error);
    }
  })
);
