
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "support-form"
      });
    }

    if (url.pathname === "/api/db-health") {
      try {
        if (!env.DB) {
          throw new Error("D1 binding not found");
        }

        await env.DB.prepare("SELECT 1 AS ok").first();

        return Response.json({
          ok: true,
          database: "connected"
        });
      } catch {
        return Response.json(
          {
            ok: false,
            database: "not connected"
          },
          { status: 500 }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
