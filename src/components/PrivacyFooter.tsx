/*--------------------------------------------------------*\
|  ██████   ██  |
|  ██  ██   ██  |
|  ██  ██   ██  |
|  ██████   ██  |  binary : tech art
|
|  Privacy Policy link placed at the end of <main> content.
|  (OAuth providers require a privacy policy link on pages)
|----------------------------------------------------------
|  Copyright(C) 2021 Valeriy Novytskyy
\*---------------------------------------------------------*/

import React, { FC } from 'react';
import styled from 'styled-components';
import { Link } from 'gatsby';

const Footer = styled.footer`
  text-align: right;
  font-family: ${(props) => props.theme.smallFont};
  font-size: ${(props) => props.theme.smallFontSize};
  margin: 0;
  padding: 0;
`;

// Render inside <main> so "main p" global styles apply reading column gutters
const PrivacyFooter: FC = () => (
  <Footer>
    <p>
      <Link to="/privacy-policy">Privacy Policy</Link>
    </p>
  </Footer>
);

export default PrivacyFooter;
