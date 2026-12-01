const { ApolloServer } = require('apollo-server-lambda');
const { typeDefs } = require('./typeDefs');
const { resolvers } = require('./resolvers');
const { getUser } = require('./auth');

// Created once per Lambda container and reused across warm invocations
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ event }) => ({
    user: getUser(event.requestContext)
  }),
});

const apolloHandler = server.createHandler({
  cors: {
    origin: '*',
    credentials: true,
  },
});

// Async handler (Lambda Node.js 24+ no longer supports callback handlers).
// Called without a callback, Apollo's handler returns a promise.
exports.handler = async (event, context) => apolloHandler(event, context);
