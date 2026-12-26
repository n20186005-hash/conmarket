export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.conmarket.org") { url.hostname = "conmarket.org"; url.protocol = "https:"; return Response.redirect(url.href, 308); }
    if (url.hostname === "conmarket.org" && url.protocol === "http:") { url.protocol = "https:"; return Response.redirect(url.href, 308); }
    const head = request.method === "HEAD";
    const finish = response => head ? new Response(null, {status: response.status, headers: response.headers}) : response;
    if (url.pathname === "/api/weather") {
      if (!["GET", "HEAD"].includes(request.method)) return new Response(null, {status:405, headers:{Allow:"GET, HEAD"}});
      return finish(new Response('Weather endpoint retired', {status:410, headers:{"cache-control":"no-store"}}));
    }
    const explicitError = /^\/(?:(?:en|zh|ko)\/)?404(?:\.html|\/)?$/.test(url.pathname);
    const response = explicitError ? new Response(null, {status:404}) : await env.ASSETS.fetch(request);
    if (response.status !== 404) return finish(response);
    const locale = url.pathname.match(/^\/(en|zh|ko)(?:\/|$)/)?.[1];
    const errorUrl = new URL(locale ? `/${locale}/404/` : "/404", url);
    const error = await env.ASSETS.fetch(new Request(errorUrl, {method:"GET"}));
    const headers = new Headers(error.headers);headers.delete("location");headers.set("x-robots-tag","noindex");headers.set("cache-control","no-store");
    return new Response(head ? null : error.body, {status:404,headers});
  }
};
