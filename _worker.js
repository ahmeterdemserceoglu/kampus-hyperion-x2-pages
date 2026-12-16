const ORIGIN = "https://origin.hdticaret.com:8443";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === "/api/v2/feed" || p === "/api/v2/sync" || p.startsWith("/api/v2/sync/")) {
      const target = ORIGIN + p + url.search;
      const headers = new Headers(request.headers);
      headers.delete("host");
      const init = { method: request.method, headers, redirect: "manual" };
      if (request.method !== "GET" && request.method !== "HEAD") init.body = request.body;
      return fetch(target, init);
    }
    return env.ASSETS.fetch(request);
  },
};