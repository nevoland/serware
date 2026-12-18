/**
 * Decoded values of the parameters of a matched URL path, by parameter name: a list of segments for a catch-all, which is empty when it is absent, and no value for the other absent optional parameters.
 */
export type RouteParamMap = Record<string, string | readonly string[]>;
