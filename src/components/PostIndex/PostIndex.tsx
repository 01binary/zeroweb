/*--------------------------------------------------------*\
|  ██████   ██  |
|  ██  ██   ██  |
|  ██  ██   ██  |
|  ██████   ██  |  binary : tech art
|
|  Index page template (articles and projects).
|----------------------------------------------------------
|  Copyright(C) 2021 Valeriy Novytskyy
\*---------------------------------------------------------*/

import React, { FC } from 'react';
import { graphql } from 'gatsby';
import styled from 'styled-components';
import { getTagDescriptionById } from '../../components/TagList';
import Title from '../../components/Title';
import PostList from './PostList';
import Summary from '../../components/Summary';
import { AllPostsQuery } from '../../types/AllPostsQuery';
import { Pagination, PaginationProps } from './Pagination';
import PrivacyFooter from '../PrivacyFooter';

const Container = styled.main`
  padding-bottom: calc(${(props) => props.theme.spacing} * 3.5);
`;

type IndexQuery = {
  data: AllPostsQuery;
  pageContext: {
    tag: string;
  } & PaginationProps;
};

const PostIndex: FC<IndexQuery> = ({
  pageContext: {
    tag,
    collection,
    numberOfPages,
    humanPageNumber,
    nextPagePath,
    previousPagePath,
  },
  data: {
    allMdx: { nodes, group },
  },
}) => (
  <Container>
    <Title collection={collection}>{collection}</Title>

    {tag && (
      <Summary>
        All <b>{getTagDescriptionById(tag)}</b> {collection}:
      </Summary>
    )}

    <PostList nodes={nodes} group={group} />

    <Pagination
      {...{
        collection,
        numberOfPages,
        humanPageNumber,
        nextPagePath,
        previousPagePath,
      }}
    />

    <PrivacyFooter />
  </Container>
);

export const pageQuery = graphql`
  query($collection: String!, $skip: Int, $limit: Int, $tag: String) {
    allMdx(
      sort: { fields: [frontmatter___date], order: DESC }
      skip: $skip
      limit: $limit
      filter: {
        fields: { collection: { eq: $collection }, tags: { eq: $tag } }
        frontmatter: { published: { ne: false } }
      }
    ) {
      nodes {
        slug
        timeToRead
        frontmatter {
          title
          relativeDate: date(fromNow: true)
          date(formatString: "MMMM DD, YYYY")
          pinned
          published
          description
          image {
            childImageSharp {
              fluid(maxWidth: 640) {
                ...GatsbyImageSharpFluid
              }
            }
          }
        }
        fields {
          url
          collection
          tags
        }
      }
      group(field: frontmatter___tags) {
        tag: fieldValue
        totalCount
      }
    }
  }
`;

export default PostIndex;
