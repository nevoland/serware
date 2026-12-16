import {
  combine,
  exact,
  onUse,
  routeMethod,
  routeUrl,
  withJson,
  writeBody,
  writeContentLength,
  writeHeaders,
} from "#lib";

/**
 * Serware handlers mounted as an Express middleware. Requests that no route matches go to the next Express middleware.
 */
export const serware = onUse(
  combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    routeUrl({
      "/setup": exact(
        routeMethod({
          GET: (request) =>
            request.respond(withJson({ projectName: "Serware" })),
        }),
      ),
    }),
  ),
);
