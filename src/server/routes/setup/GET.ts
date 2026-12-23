import { type Handler, withJson } from "#lib";

/**
 * Responds with the setup of the project, which the client shows.
 */
const getSetup: Handler = (request) =>
  request.respond(withJson({ projectName: "Serware" }));

export default getSetup;
