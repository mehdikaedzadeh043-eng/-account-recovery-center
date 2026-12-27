export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health" && request.method === "GET") {
      return Response.json({ ok: true, service: "demo-support-form" });
    }

    if (url.pathname === "/api/request" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return Response.json({ ok: false, message: "Richiesta non valida." }, { status: 400 });
      }

      const phone = String(body.phone || "").trim();
      if (!/^09\d{9}$/.test(phone) || body.consent !== true) {
        return Response.json({
          ok: false,
          message: "Inserisci un numero valido e conferma di aver letto l'informativa."
        }, { status: 400 });
      }

      // Demo only: no personal data is stored, logged, or forwarded.
      const code = "DEMO-" + crypto.randomUUID().slice(0, 6).toUpperCase();
      return Response.json({
        ok: true,
        demo: true,
        code,
        message: "Demo completata. Nessun dato è stato inviato o salvato."
      });
    }

    return env.ASSETS.fetch(request);
  }
};
