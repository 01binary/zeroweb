/*--------------------------------------------------------*\
|  ██████   ██  |
|  ██  ██   ██  |
|  ██  ██   ██  |
|  ██████   ██  |  binary : tech art
|
|  Privacy Policy page.
|----------------------------------------------------------
|  Copyright(C) 2021 Valeriy Novytskyy
\*---------------------------------------------------------*/

import React, { FC } from 'react';
import styled from 'styled-components';
import Title from '../components/Title';
import { List } from '../components/Post/UnorderedList';
import PrivacyPolicyIcon from '../images/privacy.svg';

const Policy = styled.section`
  margin-right: ${(props) => props.theme.spacingHalf};

  opacity: 0;
  animation: slideIn ${(props) => props.theme.animationSlow} 0.2s ease-out 1;
  animation-fill-mode: forwards;

  // Flickers on Safari due to opacity
  transform-style: preserve-3d;
  backface-visibility: hidden;

  @keyframes slideIn {
    0% {
      opacity: 0;
      transform: translateY(8px);
    }

    100% {
      opacity: 1;
      transform: translateY(0px);
    }
  }
`;

const PolicyHeader = styled.section`
  display: flex;
  align-items: center;
  margin-left: ${(props) => props.theme.spacingHalf};
`;

const StyledPolicyIcon = styled(PrivacyPolicyIcon)`
  margin-right: ${(props) => props.theme.spacingHalf};
`;

const CONTACT_EMAIL = '01binaryproductions@gmail.com';

const Contact: FC = () => (
  <a href={`mailto:${CONTACT_EMAIL}`}>
    01binaryproductions <em>at</em> gmail.com
  </a>
);

const PrivacyPolicy: FC = () => (
  <main>
    <Title collection="about">Privacy Policy</Title>
    <Policy>
      <PolicyHeader>
        <StyledPolicyIcon />
        Hi there!
      </PolicyHeader>
      <p>
        This policy explains what information 01binary.us ("this site", "I",
        "me") collects when you read, sign in, comment, or react, how that
        information is used, and how you can have it removed. I collect only
        the minimum needed to display comments and reactions, and I never sell
        your information or use it for advertising.
      </p>
      <p>
        <em>Effective date: December 1, 2026</em>
      </p>

      <h2>Signing in</h2>
      <p>
        Reading the site and its comments does not require an account. To post
        comments, highlights, reactions, or votes, you can sign in with Google,
        Facebook, GitHub, or X (Twitter). When you do, this site receives the
        following from the provider you choose:
      </p>
      <List>
        <li>
          <strong>Account ID</strong>: a number or identifier assigned by the
          provider. It does not contain your name or email, and is used to
          recognize you when you sign in again.
        </li>
        <li>
          <strong>Display name</strong>: shown next to your comments and
          reactions.
        </li>
        <li>
          <strong>Profile picture URL</strong>: used to display your avatar next
          to your comments.
        </li>
      </List>
      <p>
        This site does not request or receive your email address, contacts,
        files, or any other data from your social account, and it cannot post
        on your behalf.
      </p>

      <h2>Google user data</h2>
      <p>
        When you sign in with Google, this site requests only the basic{' '}
        <strong>openid</strong> and <strong>profile</strong> permissions. From
        your Google Account it receives your Google account ID, your name, and
        your profile picture URL, and uses them only to:
      </p>
      <List>
        <li>verify your identity when you sign in</li>
        <li>display your name and picture next to your comments and reactions</li>
        <li>
          let you edit or delete your own comments, and prevent duplicate
          reactions and votes
        </li>
      </List>
      <p>
        The sign-in token issued by Google is used once to verify your identity
        and is not stored on the server. Google user data is not sold, not
        shared with third parties, not used for advertising, and not used to
        train AI or machine learning models. This site's use and transfer of
        information received from Google APIs adheres to the{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements. You can remove this site's
        access at any time from your{' '}
        <a href="https://myaccount.google.com/permissions">
          Google Account permissions
        </a>{' '}
        page.
      </p>

      <h2>What is stored</h2>
      <p>
        The following is stored in a database hosted on Amazon Web Services
        (AWS) in the United States:
      </p>
      <List>
        <li>
          Your <strong>comments and highlights</strong>, including the text you
          wrote, the passage you highlighted, and when you posted them, along
          with a copy of your display name and profile picture URL
        </li>
        <li>
          Your <strong>reactions and votes</strong>, so that each person can
          react or vote only once
        </li>
        <li>
          Your <strong>bio and location</strong>, only if you enter them in
          your profile. These are never filled in automatically
        </li>
        <li>
          A <strong>sign-in identifier</strong> that links your social account
          ID to your activity on this site
        </li>
      </List>
      <p>
        Visitors who are not signed in receive an anonymous identifier, which is
        stored only with reactions they choose to add.
      </p>

      <h2>Analytics, cookies, and third parties</h2>
      <List>
        <li>
          <strong>Google Analytics</strong> is used to count visits and see
          which articles are read. IP addresses are anonymized, and analytics
          are disabled if your browser sends a Do Not Track signal.
        </li>
        <li>
          <strong>Sign-in scripts</strong> from Google and Facebook are loaded
          to check whether you are already signed in. These providers may set
          their own cookies under their own privacy policies.
        </li>
        <li>
          <strong>Browser storage</strong>: this site stores sign-in tokens for
          GitHub and X in cookies, and caches comments in your browser's local
          storage so pages load faster. This data stays on your device.
        </li>
        <li>
          <strong>Hosting</strong>: the site and its database run on Amazon Web
          Services, which processes requests and keeps short-term server logs
          for troubleshooting.
        </li>
      </List>
      <p>
        Apart from these service providers, your information is not shared
        with, sold to, or rented to anyone.
      </p>

      <h2>Retention and deletion</h2>
      <p>
        Comments, reactions, and profile information are kept until you delete
        them or ask me to. You can delete your own comments at any time by
        signing in, clicking the ellipsis ("...") button on one of your
        comments, and selecting Delete (on mobile the button is always shown).
      </p>
      <p>
        To have all records containing your information erased, including
        reactions, votes, profile, and sign-in identifier, email <Contact />.
        I will remove them within 30 days.
      </p>

      <h2>Children</h2>
      <p>
        This site is not directed at children under 13 and does not knowingly
        collect information from them.
      </p>

      <h2>Changes and contact</h2>
      <p>
        If this policy changes, the updated version will be posted on this page
        with a new effective date. For any questions about this policy or your
        information, email <Contact />.
      </p>
    </Policy>
  </main>
);

export default PrivacyPolicy;
