import fs from "fs";
import path from "path";

const ROUTE_FILES = new Set([
  "page.tsx",
  "page.ts",
  "page.jsx",
  "page.js",
  "route.tsx",
  "route.ts",
  "route.jsx",
  "route.js",
]);

export type ProtectedRouteMatcher = {
  type: "static" | "dynamic";
  prefix: string;
};

export type ProtectedRoutesScanResult = {
  patterns: string[];
  matchers: ProtectedRouteMatcher[];
};

function isRouteGroup(segment: string): boolean {
  return segment.startsWith("(") && segment.endsWith(")");
}

function isDynamicSegment(segment: string): boolean {
  return segment.startsWith("[") && segment.endsWith("]");
}

function isPrivateFolder(name: string): boolean {
  return name.startsWith("_") || name.startsWith("@");
}

function segmentToPattern(segment: string): string {
  if (segment.startsWith("[[...") && segment.endsWith("]]")) {
    return "(.*)?";
  }
  if (segment.startsWith("[...") && segment.endsWith("]")) {
    return "(.*)";
  }
  if (isDynamicSegment(segment)) {
    return "[^/]+";
  }
  return segment;
}

function segmentsToPattern(segments: string[]): string {
  const patternBody = segments.map(segmentToPattern).join("/");
  return `/${patternBody}(.*)`;
}

function segmentsToMatcher(segments: string[]): ProtectedRouteMatcher {
  const firstDynamicIndex = segments.findIndex(isDynamicSegment);

  if (firstDynamicIndex === -1) {
    return {
      type: "static",
      prefix: `/${segments.join("/")}`,
    };
  }

  const staticSegments = segments.slice(0, firstDynamicIndex);
  const prefix =
    staticSegments.length === 0
      ? "/"
      : `/${staticSegments.join("/")}/`;

  return {
    type: "dynamic",
    prefix,
  };
}

function dedupePatterns(patterns: string[]): string[] {
  return [...new Set(patterns)].sort();
}

function dedupeMatchers(matchers: ProtectedRouteMatcher[]): ProtectedRouteMatcher[] {
  const seen = new Set<string>();

  return matchers.filter((matcher) => {
    const key = `${matcher.type}:${matcher.prefix}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

function scanDirectory(
  directory: string,
  urlSegments: string[] = [],
): ProtectedRoutesScanResult {
  const patterns: string[] = [];
  const matchers: ProtectedRouteMatcher[] = [];

  if (!fs.existsSync(directory)) {
    return { patterns, matchers };
  }

  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const hasRouteFile = entries.some(
    (entry) => entry.isFile() && ROUTE_FILES.has(entry.name),
  );

  if (hasRouteFile && urlSegments.length > 0) {
    patterns.push(segmentsToPattern(urlSegments));
    matchers.push(segmentsToMatcher(urlSegments));
  }

  for (const entry of entries) {
    if (!entry.isDirectory() || isPrivateFolder(entry.name)) {
      continue;
    }

    const nextDirectory = path.join(directory, entry.name);

    if (isRouteGroup(entry.name)) {
      const nested = scanDirectory(nextDirectory, urlSegments);
      patterns.push(...nested.patterns);
      matchers.push(...nested.matchers);
      continue;
    }

    const nested = scanDirectory(nextDirectory, [...urlSegments, entry.name]);
    patterns.push(...nested.patterns);
    matchers.push(...nested.matchers);
  }

  return {
    patterns: dedupePatterns(patterns),
    matchers: dedupeMatchers(matchers),
  };
}

export function scanProtectedRoutes(
  appDirectory = path.join(process.cwd(), "app"),
): ProtectedRoutesScanResult {
  return scanDirectory(path.join(appDirectory, "(protected)"));
}
