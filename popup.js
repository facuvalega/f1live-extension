const slider = document.getElementById("delaySlider");
const display = document.getElementById("delayValue");

const savedDelay = localStorage.getItem("youtubeDelayValue") || 0;
slider.value = savedDelay;
display.textContent = parseFloat(savedDelay).toFixed(1);

// Main UC
function applyDelayToYouTube(delaySeconds) {
  const videoElement = document.querySelector("video");
  if (!videoElement) return;

  if (!window.syncAudioSetupDone) {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      window.syncAudioCtx = new AudioContext();

      window.syncSource =
        window.syncAudioCtx.createMediaElementSource(videoElement);
      window.syncDelayNode = window.syncAudioCtx.createDelay(60);

      window.syncSource.connect(window.syncDelayNode);
      window.syncDelayNode.connect(window.syncAudioCtx.destination);

      window.syncAudioSetupDone = true;
    } catch (error) {
      console.error("Error al configurar el audio:", error);
      return;
    }
  }

  if (window.syncDelayNode) {
    window.syncDelayNode.delayTime.value = delaySeconds;
  }
}

// Escucha cambios en el slider
slider.addEventListener("input", async (e) => {
  const delay = parseFloat(e.target.value);
  display.textContent = delay.toFixed(1);

  // 2. Guardar en local storage cada modificación.
  localStorage.setItem("youtubeDelayValue", delay);

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (tab && tab.url.includes("youtube.com")) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: applyDelayToYouTube,
      args: [delay],
    });
  }
});
