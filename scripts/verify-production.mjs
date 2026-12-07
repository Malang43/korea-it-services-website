import fs from "node:fs";
const response = await fetch("https://onsiteitdesk.com/", {
  signal: AbortSignal.timeout(20000),
});
const html = await response.text();
const build = html.match(/name="build-commit" content="([^"]+)/)?.[1];
const result = {
  status: response.status,
  url: response.url,
  build,
  noindex: response.headers.get("x-robots-tag"),
  brand: html.includes("Onsite IT Support"),
};
console.log(JSON.stringify(result));
if (process.argv.includes("--all")) {
  const results = [];
  const routes = JSON.parse(
    fs.readFileSync("verification/onsite-routes.json", "utf8"),
  );
  for (const locale of ["en", "ko"])
    for (const route of routes) {
      const path =
        (locale === "ko" ? "/ko" : "") +
        "/" +
        (route.slug ? route.slug + "/" : "");
      const r = await fetch("https://onsiteitdesk.com" + path, {
        signal: AbortSignal.timeout(20000),
      });
      const text = await r.text();
      results.push({
        path,
        status: r.status,
        build: text.match(/name="build-commit" content="([^"]+)/)?.[1],
        canonical: text.match(/rel="canonical" href="([^"]+)/)?.[1],
      });
    }
  const api = await fetch("https://onsiteitdesk.com/api/contact/");
  const www = await fetch("https://www.onsiteitdesk.com/");
  const http = await fetch("http://onsiteitdesk.com/");
  const output = {
    ...result,
    routes: results,
    api: { status: api.status, body: await api.json() },
    www: { status: www.status, url: www.url },
    http: { status: http.status, url: http.url },
  };
  fs.writeFileSync(
    "verification/onsite-production-results.json",
    JSON.stringify(output, null, 2),
  );
  console.log(
    JSON.stringify({
      routes: results.length,
      failures: results.filter((r) => r.status !== 200 || r.build !== build),
      api: output.api,
      www: output.www,
      http: output.http,
    }),
  );
}
