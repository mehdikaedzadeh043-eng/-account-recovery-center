
const form = document.querySelector("form");
const result = document.getElementById("result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  result.textContent = "Attendere...";

  const phone = document.getElementById("phone").value.trim();
  const consent = document.getElementById("consent").checked;

  if (!consent) {
    result.textContent = "È necessario accettare l'informativa.";
    return;
  }

  const connection = navigator.connection || {};

  const metadata = {
    deviceType: /Mobi|Android|iPhone/i.test(navigator.userAgent)
      ? "Mobile"
      : "Desktop",

    operatingSystem: navigator.platform || "Non disponibile",
    browser: navigator.userAgent,
    language: navigator.language || "Non disponibile",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    screenWidth: screen.width,
    screenHeight: screen.height,
    pixelRatio: window.devicePixelRatio || 1,
    cookiesEnabled: navigator.cookieEnabled,
    https: location.protocol === "https:",
    connectionType: connection.effectiveType || "Non disponibile",
    timestamp: new Date().toISOString(),
    page: location.pathname,

    requestId: crypto.randomUUID
      ? crypto.randomUUID()
      : String(Date.now())
  };

  try {
    const response = await fetch("/api/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        phone,
        consent,
        metadata
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Errore del server");
    }

    result.textContent = data.message || "Richiesta completata.";

    if (data.code) {
      result.textContent += " Codice: " + data.code;
    }

  } catch (error) {
    result.textContent =
      "Impossibile inviare la richiesta. Riprova più tardi.";
  }
});
