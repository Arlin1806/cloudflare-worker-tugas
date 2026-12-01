export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/hello") {
      const name = url.searchParams.get("name") || "Dunia";
      return Response.json({
        message: `Halo, ${name}!`,
        time: new Date().toISOString(),
      });
    }
    return env.ASSETS.fetch(request);
  },
};
