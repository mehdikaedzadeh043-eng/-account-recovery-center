const form = document.getElementById("form");
const result = document.getElementById("result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  result.textContent = "Attendere...";

  const phone = document.getElementById("phone").value.trim();
  const consent = document.getElementById("consent").checked;

  try {
    const response = await fetch("/api/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ phone, consent })
    });

    const data = await response.json();

    result.textContent = data.message || "Richiesta completata.";

    if (data.code) {
      result.textContent += " Codice: " + data.code;
    }
  } catch {
    result.textContent = "Il servizio API non è pubblicato correttamente.";
  }
});
