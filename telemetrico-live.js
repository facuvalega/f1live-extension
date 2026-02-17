document.addEventListener("DOMContentLoaded", () => {
  const btnLive = document.getElementById("btnLiveStream");
  const statusDot = document.getElementById("liveStatusDot");
  const streamUrl = "https://www.youtube.com/@TelemetricoF1/live";

  // 1. Manejar el clic del botón para abrir la pestaña
  if (btnLive) {
    btnLive.addEventListener("click", (e) => {
      e.preventDefault();
      chrome.tabs.create({ url: streamUrl, active: true });
    });
  }

  // 2. Comprobar si el canal está en vivo
  async function checkLiveStatus() {
    try {
      const response = await fetch(streamUrl);
      const text = await response.text();

      if (text.includes('"isLiveNow":true')) {
        statusDot.style.display = "block";
        btnLive.style.borderColor = "#ff3b30";
        btnLive.style.color = "#fff";
      } else {
        statusDot.style.display = "none";
      }
    } catch (error) {
      console.log("No se pudo verificar el estado en vivo:", error);
    }
  }

  checkLiveStatus();
});
