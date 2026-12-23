import {
  combine,
  onUse,
  routeFolder,
  writeBody,
  writeContentLength,
  writeHeaders,
} from "#lib";

import routeList from "../routes.ts";

/**
 * Serware handlers mounted as an Express middleware. The modules of `src/server/routes` answer the requests, and the requests that none of them covers go to the next Express middleware.
 */
export const serware = onUse(
  combine(
    writeBody,
    writeHeaders,
    writeContentLength,
    routeFolder(routeList, { prefix: "routes/" }),
  ),
);
