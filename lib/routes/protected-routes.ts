import {
  protectedRouteMatchers,
  protectedRoutePatterns,
} from "./protected-routes.generated";

export { protectedRouteMatchers, protectedRoutePatterns };

type ProtectedRouteMatcher = {
  type: "static" | "dynamic";
  prefix: string;
};

export function isProtectedPathname(pathname: string): boolean {
  const normalizedPath = pathname.split("?")[0].replace(/\/$/, "") || "/";

  return (protectedRouteMatchers as readonly ProtectedRouteMatcher[]).some(
    (matcher) => {
      if (matcher.type === "dynamic") {
        return normalizedPath.startsWith(matcher.prefix);
      }

      return (
        normalizedPath === matcher.prefix ||
        normalizedPath.startsWith(`${matcher.prefix}/`)
      );
    },
  );
}
