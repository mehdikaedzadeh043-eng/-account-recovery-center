
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "support-form" });
    }

    if (url.pathname === "/api/setup/chat-id" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return Response.json({ ok: false }, { status: 400 });
      }

      if (!env.SETUP_KEY || body.setupKey !== env.SETUP_KEY) {
        return Response.json({ ok: false }, { status: 403 });
      }

      if (!env.BOT_TOKEN) {
        return Response.json({ ok: false, message: "Bot not configured" }, { status: 500 });
      }

      const response = await fetch(
        `https://botapi.rubika.ir/v3/${env.BOT_TOKEN}/getUpdates`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ limit: 20 })
        }
      );

      const result = await response.json();

      if (result.status !== "OK") {
        return Response.json({ ok: false, message: "Bot API error" }, { status: 502 });
      }

      const updates = result.data?.updates || [];
      const update = [...updates].reverse().find(
        item => item.type === "NewMessage" && item.chat_id
      );

      if (!update) {
        return Response.json({
          ok: false,
          message: "No new private message found. Send a new message to your bot."
        });
      }

      return Response.json({ ok: true, chat_id: update.chat_id });
    }

    return env.ASSETS.fetch(request);
  }
};
