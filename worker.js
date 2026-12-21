// Permanent redirects that protect search rankings, then the static site.
const HOST = "dumpsterrentalwakeforestnc.com";

// Old address -> current address. Add any old WordPress URLs here.
const MOVED = {
  "/sitemap_index.xml": "/sitemap.xml",
  "/wp-sitemap.xml": "/sitemap.xml",
  "/page-sitemap.xml": "/sitemap.xml",
  "/post-sitemap.xml": "/sitemap.xml",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isSite = url.hostname === HOST || url.hostname === "www." + HOST;
    let target = MOVED[url.pathname] || null;

    if (!target && isSite && (url.hostname !== HOST || url.protocol !== "https:")) {
      target = url.pathname;
    }

    if (!target) {
      const response = await env.ASSETS.fetch(request);
      if (response.status !== 307) return response;
      // Missing slash or /index.html: make the redirect permanent.
      target = new URL(response.headers.get("Location"), url).pathname;
    } else if (!target.endsWith("/") && !target.split("/").pop().includes(".")) {
      // Add the slash here so www and slash fixes happen in one hop.
      const probe = await env.ASSETS.fetch(new URL(target, "https://" + HOST));
      if (probe.status === 307) target = new URL(probe.headers.get("Location"), "https://" + HOST).pathname;
    }

    const destination = new URL(isSite ? "https://" + HOST : url.origin);
    destination.pathname = target;
    destination.search = url.search;
    return Response.redirect(destination.toString(), 301);
  },
};
